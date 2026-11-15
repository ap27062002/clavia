// The skill library's "/" menu, with one selected row and its description card, as Claude's own "/"
// menu does it (LB-840).
//
// The SDK keeps two highlights that do not know about each other: the row the arrow keys select
// (`aria-selected`, its grey; Enter picks it) and the row under the mouse (a CSS hover grey, and a
// Joy Tooltip it opens on hover). So two rows were grey and two cards open, and when the mouse
// left the list nothing looked selected. In Claude there is one selected row: the mouse over a row
// selects it, ↑/↓ move it from there, it stays selected when the mouse leaves, and its card shows.
//
// THE HOOK-IN. Each row is `div[data-skill-id][role=option]`; its first child is the element the
// Tooltip listens on.
//   - The mouse moving onto a row moves the SDK's own selection to it: we press ↑ or ↓ in the box
//     (the focused editor), one key per selection change, so Enter then picks that row too.
//   - Whenever the selected row changes (`aria-selected`), its card opens (we send its anchor the
//     `mouseover` a hover would) and the card before it closes (a `mouseout` to the page).
//   - The person's own mouseover and mouseout on a skill row are kept from its Tooltip, so the only
//     card is the selected row's, and it stays when the mouse leaves the list.
// word.css drops the hover grey from rows that are not selected. The watcher skips the events it
// sends itself (marked SENT).

/** A row of the skill library's "/" menu. */
export const SKILL_ROW = '[data-skill-id][role="option"]'

/** Marks the events this watcher sends, so its own listeners skip them. */
const SENT = Symbol('skillTooltipKeyboard')

const sentByUs = (event: Event) => SENT in event

function mark<E extends Event>(event: E): E {
  Object.defineProperty(event, SENT, { value: true })
  return event
}

function sendMouse(target: Element, type: 'mouseover' | 'mouseout') {
  target.dispatchEvent(mark(new MouseEvent(type, { bubbles: true, cancelable: true, relatedTarget: document.body })))
}

function sendKey(target: Element, key: 'ArrowDown' | 'ArrowUp') {
  target.dispatchEvent(mark(new KeyboardEvent('keydown', { key, code: key, bubbles: true, cancelable: true })))
}

/** The element a row's description Tooltip listens on: the row's first child. */
function anchorOf(row: Element): Element | null {
  return row.firstElementChild
}

/** Watches `root` for the skill menu and keeps one selected row and its card; returns the cleanup. */
export function watchSkillTooltipKeyboard(root: Node = document.body): () => void {
  const scope = root as ParentNode
  let opened: Element | null = null // the anchor whose card this watcher opened
  let target: Element | null = null // the row the mouse is over, while the selection walks to it

  // One key at a time: the SDK reads its selection from React state, so keys sent together all
  // start from the same row. Each `aria-selected` change sends the next one, until it is there.
  const step = () => {
    if (!target?.isConnected) {
      target = null
      return
    }
    const all = rows()
    const from = all.findIndex((r) => r.getAttribute('aria-selected') === 'true')
    const to = all.indexOf(target)
    const editor = document.activeElement
    if (to < 0 || from < 0 || from === to || !editor) {
      target = null
      return
    }
    sendKey(editor, to > from ? 'ArrowDown' : 'ArrowUp')
  }

  const rows = () => Array.from(scope.querySelectorAll?.(SKILL_ROW) ?? [])
  const selectedRow = () => scope.querySelector?.(`${SKILL_ROW}[aria-selected="true"]`) ?? null

  const open = (anchor: Element | null) => {
    if (opened && opened !== anchor && opened.isConnected) sendMouse(opened, 'mouseout')
    opened = anchor
    if (anchor) sendMouse(anchor, 'mouseover')
  }

  // The selection moved (keys, or the mouse through us): its card, and only its card.
  const sync = () => {
    if (!rows().length) {
      opened = null
      return
    }
    const row = selectedRow()
    if (target && row !== target) {
      step()
      return
    }
    target = null
    const anchor = row ? anchorOf(row) : null
    if (anchor !== opened) open(anchor)
  }

  const observer = new MutationObserver(sync)
  observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected'] })

  // The mouse moving onto a row selects it, the way the arrow keys would. Only a real move counts:
  // walking the selection scrolls the list, which slides another row under a still mouse, and that
  // must not choose a new row (the pointer did not move, so its position is the same).
  let lastX = Number.NaN
  let lastY = Number.NaN
  const onMove = (event: MouseEvent) => {
    if (sentByUs(event) || !(event.target instanceof Element)) return
    const moved = event.clientX !== lastX || event.clientY !== lastY
    lastX = event.clientX
    lastY = event.clientY
    if (!moved) return
    const row = event.target.closest(SKILL_ROW)
    if (!row || row === target || row.getAttribute('aria-selected') === 'true') return
    target = row
    step()
  }

  // The SDK's own hover card would show the row under the mouse, which can differ from the selected
  // row (the list scrolls under a still mouse). So the person's mouseover and mouseout never reach a
  // skill row's Tooltip: its card opens and closes only for the selected row, through us. The card
  // then stays when the mouse leaves the list, as the selection does.
  const onHoverEdge = (event: MouseEvent) => {
    if (sentByUs(event) || !(event.target instanceof Element) || !event.target.closest(SKILL_ROW)) return
    event.stopPropagation()
  }

  // A person's own ↑/↓ stops a walk to the mouse's row: the keys win.
  const onKey = (event: KeyboardEvent) => {
    if (!sentByUs(event) && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) target = null
  }

  document.addEventListener('mousemove', onMove, true)
  document.addEventListener('mouseover', onHoverEdge, true)
  document.addEventListener('mouseout', onHoverEdge, true)
  document.addEventListener('keydown', onKey, true)

  return () => {
    observer.disconnect()
    document.removeEventListener('mousemove', onMove, true)
    document.removeEventListener('mouseover', onHoverEdge, true)
    document.removeEventListener('mouseout', onHoverEdge, true)
    document.removeEventListener('keydown', onKey, true)
    if (opened?.isConnected) sendMouse(opened, 'mouseout')
    opened = null
  }
}
