// A tab-aligned line in the file's look (LB-537): a signature block's two columns, "By ____    By ____",
// sit where the Word file draws them. The live doc keeps a file's tab as a row of spaces; `drawPage`
// puts the last stretch of each tab's spaces in a `rqp-gap` spacer the caret cannot enter
// (`contenteditable="false"`), with the place the file draws the next words at (`data-x`). This
// file only sets each spacer's width, so the words after it start at that place.
//
// DRAW ONLY. Only a spacer's width is set here: never a word, never the page's structure, so what the
// page reads back, its undo steps and the caret are untouched. A spacer's spaces are the block's own
// words (`inlineToMd` keeps a span's words), so the page reads back the same with or without them.
//
// When (review round 2): on draw, once the fonts are in, when the page changes width (the window, a
// panel opening), when a block is typed in (that block), and when the caret leaves a block.
//
// Keys beside a spacer (review round 3): Backspace or Delete next to one takes one space at a time
// (`gapBeside`, `takeSpace`), and a selection over one opens it up (`openGaps`), with Track changes
// on or off; the caret is never put back inside one (`placeCaret`). A spacer drawn 0 wide shows no
// space: a key beside it goes past it to the next visible character (`pastHidden`, final check).
import { gapWidth, hiddenBlank } from '@/data/liveDocMd'

const GAP = 'span.rqp-gap[data-x]'
const BLOCK = 'p, h1, h2, h3, h4, h5, h6, li'

/** Every tab gap on the page set to the file's place, but in `skip` (the block the caret is in). */
export function alignTabs(root: HTMLElement, skip?: Element | null): void {
  const blocks = new Set<HTMLElement>()
  for (const g of root.querySelectorAll<HTMLElement>(GAP)) {
    const b = g.closest<HTMLElement>(BLOCK)
    if (b && b !== skip && root.contains(b)) blocks.add(b)
  }
  for (const b of blocks) alignBlock(b)
}

/** The block (paragraph, heading, list item) a node is in, on the page `root`. */
export function blockAt(root: HTMLElement, n: Node | null | undefined): HTMLElement | null {
  const el = n?.nodeType === Node.TEXT_NODE ? n.parentElement : (n as Element | null | undefined)
  const b = el?.closest?.<HTMLElement>(BLOCK) ?? null
  return b && root.contains(b) ? b : null
}

/**
 * The width of the words just after `g` that belong together: up to a row of spaces, a blank to
 * fill (a row of underscores), a tracked deletion, the next gap (`next`) or the block's end. These
 * are the words a tab sets ("Printed Name:", "ChargePoint, Inc."): they never split across lines.
 */
function wordsAfter(g: HTMLElement, next: HTMLElement | undefined, el: HTMLElement): number {
  let w = 0
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  walker.currentNode = g
  const r = document.createRange()
  while (walker.nextNode()) {
    const t = walker.currentNode as Text
    if (g.contains(t)) continue
    if (next && (next.contains(t) || next.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)) break
    if (t.parentElement?.closest('del')) break
    const stop = /\s{2,}|_{3,}/.exec(t.data)?.index ?? -1
    const end = stop < 0 ? t.data.length : stop
    if (end > 0) {
      r.setStart(t, 0)
      r.setEnd(t, end)
      for (const rc of r.getClientRects()) w += rc.width
    }
    if (stop >= 0) break
  }
  return w
}

function alignBlock(el: HTMLElement): void {
  const gaps = [...el.querySelectorAll<HTMLElement>(GAP)]
  if (!gaps.length) return
  // measured afresh: each gap's place depends on the gaps before it
  for (const g of gaps) g.style.width = '0px'
  const cs = getComputedStyle(el)
  const box = el.getBoundingClientRect()
  const left = box.left + (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.borderLeftWidth) || 0)
  const right = box.right - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.borderRightWidth) || 0)
  gaps.forEach((g, i) => {
    const at = g.getBoundingClientRect().left
    const want = Number(g.dataset.x) - (at - left)
    // the words after it stay on its line with it ("Printed Name:" never splits): the gap gives
    // way down to one space, and the words wrap as the page wraps them only when even that is too wide
    const room = right - at - wordsAfter(g, gaps[i + 1], el) - 2
    const space = (parseFloat(getComputedStyle(g).fontSize) || 14) * 0.28
    g.style.width = `${gapWidth({ want, room, space, line: right - at })}px`
  })
}

/**
 * A run in its own ink (a white placeholder) is drawn in it until its block is edited (review round 2):
 * from then on the block's words are the page's own colour, so what is typed in it is seen. Drawn
 * only: the ink is never saved, so nothing about the save changes.
 */
export function inkOff(block: HTMLElement | null): void {
  if (!block) return
  for (const s of block.querySelectorAll<HTMLElement>('span.rqp-ink')) {
    s.classList.remove('rqp-ink')
    s.style.removeProperty('color')
    // a blank the file underlines (`withBlanks`, round 3): what is typed in it is not underlined once saved
    s.style.removeProperty('text-decoration')
  }
}

/**
 * The spacer right beside a collapsed caret, on the side Backspace (`back`) or Delete reaches,
 * with nothing between them (LB-537 round 3). Null when the caret is not next to one.
 */
export function gapBeside(root: HTMLElement, r: Range, back: boolean): HTMLElement | null {
  const block = blockAt(root, r.startContainer)
  if (!block || !r.collapsed) return null
  const w = document.createTreeWalker(block, NodeFilter.SHOW_TEXT)
  let pick: Text | null = null
  for (let t = w.nextNode() as Text | null; t; t = w.nextNode() as Text | null) {
    if (!t.length) continue
    if (back) {
      if (r.comparePoint(t, t.length) <= 0) pick = t
      else break
    } else if (r.comparePoint(t, 0) >= 0) {
      pick = t
      break
    }
  }
  const g = pick?.parentElement?.closest<HTMLElement>('span.rqp-gap')
  if (!pick || !g || !block.contains(g)) return null
  const between = document.createRange()
  if (back) {
    between.setStart(pick, pick.length)
    between.setEnd(r.startContainer, r.startOffset)
  } else {
    between.setStart(r.startContainer, r.startOffset)
    between.setEnd(pick, 0)
  }
  return between.toString() === '' ? g : null
}

/**
 * The caret moved past every spacer drawn 0 wide right beside it, on the side Backspace or
 * ArrowLeft (`back`), or Delete or ArrowRight, reach (LB-537 final check): such a spacer shows no
 * space, so the key acts on the next visible character beyond it, and its spaces stay. Returns the
 * caret's new place (`r` itself when there is none beside it) and the spacer with a width beside
 * that place, if any.
 */
export function pastHidden(root: HTMLElement, r: Range, back: boolean): { at: Range; gap: HTMLElement | null } {
  let at = r
  let gap = gapBeside(root, at, back)
  while (gap && hiddenBlank({ x: gap.dataset.x, width: gap.style.width })) {
    at = document.createRange()
    if (back) at.setStartBefore(gap)
    else at.setStartAfter(gap)
    at.collapse(true)
    gap = gapBeside(root, at, back)
  }
  return { at, gap }
}

/**
 * One space of a spacer taken out beside it, as a plain space of the line, for Backspace (its last,
 * `back`) or Delete (its first) to remove or strike as they do any character (LB-537 round 3): one
 * key, one space, with Track changes on or off. The spacer keeps the rest, and its place; its last
 * space takes it with it. Returns the range over the space (or spaces) taken out.
 */
export function takeSpace(g: HTMLElement, back: boolean): Range {
  const all = g.textContent ?? ''
  const one = document.createTextNode(back ? all.slice(-1) : all.slice(0, 1))
  if (all.length <= 1) g.replaceWith(one)
  else {
    g.textContent = back ? all.slice(0, -1) : all.slice(1)
    if (back) g.after(one)
    else g.before(one)
  }
  const r = document.createRange()
  r.selectNodeContents(one)
  return r
}

/**
 * The spacers inside a selection opened up into the line's own spaces, so a tracked deletion or
 * a typed replacement takes their spaces with the rest (LB-537 round 3): a spacer's words are the
 * block's, but the caret cannot enter it, so the page's own edits pass over it. The range keeps its
 * ends.
 */
/** A selection that holds any part of a tab gap (LB-537): replacing it must take the gap too. */
export function coversGap(r: Range, root: HTMLElement): boolean {
  if (r.collapsed) return false
  for (const g of root.querySelectorAll<HTMLElement>('span.rqp-gap')) if (r.intersectsNode(g)) return true
  return false
}

export function openGaps(r: Range, root: HTMLElement): void {
  if (r.collapsed) return
  for (const g of root.querySelectorAll<HTMLElement>('span.rqp-gap')) {
    if (!r.intersectsNode(g)) continue
    g.before(...Array.from(g.childNodes))
    g.remove()
  }
}

/**
 * Keeps the page's tab gaps true while it is open: when the page changes width (never in the block
 * the caret is in), when a block is typed in, and when the caret leaves a block. Returns the undo.
 */
export function watchTabs(root: HTMLElement): () => void {
  let frame = 0
  // what to align at the next frame: the whole page (but the caret's block), and blocks by name
  let page = false
  const some = new Set<HTMLElement>()
  let caretIn: HTMLElement | null = null
  const sel = () => window.getSelection()
  const later = () => {
    window.cancelAnimationFrame(frame)
    frame = window.requestAnimationFrame(() => {
      if (page) alignTabs(root, blockAt(root, sel()?.anchorNode))
      for (const b of some) if (root.contains(b)) alignBlock(b)
      page = false
      some.clear()
    })
  }
  // the page's width only (round 3): a block growing as it is typed in is the typing's to follow
  let width = root.getBoundingClientRect().width
  const ro =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          const now = root.getBoundingClientRect().width
          if (Math.abs(now - width) < 0.5) return
          width = now
          page = true
          later()
        })
      : null
  ro?.observe(root)
  // typing (tracked typing is put in by the page itself, with no input event after it): once the
  // edit is in (a frame later, round 3: after the editor's own undo step is taken, so undo brings
  // the words back in their ink), the block typed in loses its inks, and its spacers' widths follow
  // its words, so the words after a gap stay together. Never while an input method is composing.
  const typed = new Set<HTMLElement>()
  let tFrame = 0
  const onInput = (e: Event) => {
    if ((e as InputEvent).isComposing) return
    const b = blockAt(root, sel()?.anchorNode)
    if (!b) return
    typed.add(b)
    window.cancelAnimationFrame(tFrame)
    tFrame = window.requestAnimationFrame(() => {
      for (const t of typed) {
        if (!root.contains(t)) continue
        inkOff(t)
        if (t.querySelector(GAP)) some.add(t)
      }
      typed.clear()
      if (some.size) later()
    })
  }
  const onSel = () => {
    const now = blockAt(root, sel()?.anchorNode)
    if (now === caretIn) return
    const left = caretIn
    caretIn = now
    if (left && root.contains(left) && left.querySelector(GAP)) {
      some.add(left)
      later()
    }
  }
  // a click on a gap puts the caret beside it, on the side clicked: the caret never goes inside one
  const onDown = (e: MouseEvent) => {
    const g = (e.target as Element | null)?.closest?.('span.rqp-gap')
    if (!g || !root.contains(g) || root.contentEditable !== 'true' || e.button !== 0 || e.shiftKey) return
    e.preventDefault()
    const box = g.getBoundingClientRect()
    const r = document.createRange()
    if (e.clientX < box.left + box.width / 2) r.setStartBefore(g)
    else r.setStartAfter(g)
    r.collapse(true)
    root.focus({ preventScroll: true })
    const s = sel()
    s?.removeAllRanges()
    s?.addRange(r)
  }
  root.addEventListener('mousedown', onDown)
  root.addEventListener('input', onInput)
  root.addEventListener('beforeinput', onInput)
  root.addEventListener('compositionend', onInput)
  document.addEventListener('selectionchange', onSel)
  let live = true
  if (document.fonts && document.fonts.status !== 'loaded') void document.fonts.ready.then(() => live && alignTabs(root, blockAt(root, sel()?.anchorNode)))
  return () => {
    live = false
    window.cancelAnimationFrame(frame)
    window.cancelAnimationFrame(tFrame)
    ro?.disconnect()
    root.removeEventListener('mousedown', onDown)
    root.removeEventListener('input', onInput)
    root.removeEventListener('beforeinput', onInput)
    root.removeEventListener('compositionend', onInput)
    document.removeEventListener('selectionchange', onSel)
  }
}
