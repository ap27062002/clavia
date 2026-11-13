// Typing on the live doc's page (LB-76). With Track changes on, a person's typing is tracked as
// their own marks (the reference's `insertTracked` and `markDeleted`), each naming who made it
// and when; with it off, typing goes straight into the words (`insertPlain`, `deletePlain`).
// Either way: words a person types are never part of Clavia's insertion (so accepting or
// rejecting Clavia's change never takes them with it), and Backspace or Delete never removes
// struck words, Clavia's or a person's (shown or hidden), which are for accepting or rejecting. These work on the page's own DOM, so they run in the browser only; what can be
// checked without one — the marks' markdown, finding changes, accepting and rejecting — is in
// `liveDocMd.ts` and `data/trackChanges.ts`, with tests.
//
// Words go in as text nodes, never as markup.

import { claviaOnly, decide, listChanges, markType, peopleOnly, type Change, type ResolvableNode } from '@/data/trackChanges'
import type { MiniNode } from '@/data/liveDocMd'

/** Who is typing: their marks carry it, and only their own insertions are extended or really removed. */
export interface Me {
  by?: string
  name?: string
}

/**
 * The Track changes switch: Clavia's changes drawn in the page (on) or drawn as the result, as if
 * accepted (off). Remembered per browser; on unless this browser turned it off.
 */
const TRACK_KEY = 'clavia.liveDoc.trackChanges'
export function readTracking(): boolean {
  try {
    return window.localStorage.getItem(TRACK_KEY) !== 'off'
  } catch {
    // storage refused (a sandboxed frame, some private modes): the default
    return true
  }
}
export function keepTracking(on: boolean) {
  try {
    window.localStorage.setItem(TRACK_KEY, on ? 'on' : 'off')
  } catch {
    // not remembered; this page still has it
  }
}

export function setCaret(node: Node, offset: number): Range {
  const r = document.createRange()
  r.setStart(node, offset)
  r.collapse(true)
  const sel = window.getSelection()
  sel?.removeAllRanges()
  sel?.addRange(r)
  return r
}

/**
 * Whether the character beside `offset` in `text`, before it for Backspace (`back`) or after it
 * for Delete, is white space. Such a space at the end of a line is not drawn (the browser folds
 * it away), so the browser's own one-character step (`Selection.modify`) passes over it and takes
 * the letter before instead: Backspace through a person's own tracked insertion then left its
 * spaces behind, and once the letters ran out it struck the words before it. The page takes that
 * one space itself (`extendOverSpace`).
 */
export function spaceBeside(text: string, offset: number, back: boolean): boolean {
  const c = back ? text[offset - 1] : text[offset]
  return c !== undefined && /\s/.test(c)
}

/**
 * Extends the selection over the one white-space character beside the caret, when there is one
 * (`spaceBeside`), and says whether it did; otherwise leaves it for the browser's own step.
 */
export function extendOverSpace(sel: Selection, back: boolean): boolean {
  let node = sel.focusNode
  let off = sel.focusOffset
  if (node && node.nodeType !== Node.TEXT_NODE) {
    let c: Node | null | undefined = back ? node.childNodes[off - 1] : node.childNodes[off]
    while (c && c.nodeType !== Node.TEXT_NODE) c = back ? c.lastChild : c.firstChild
    if (!c) return false
    node = c
    off = back ? (c as Text).length : 0
  }
  if (!node || node.nodeType !== Node.TEXT_NODE) return false
  if (!spaceBeside((node as Text).data, off, back)) return false
  sel.extend(node, back ? off - 1 : off + 1)
  return true
}

/** The text nodes a range touches, in page order. */
export function textNodesIn(r: Range): Text[] {
  const c = r.commonAncestorContainer
  const top = c.nodeType === Node.TEXT_NODE ? c.parentNode : c
  if (!top) return []
  const w = document.createTreeWalker(top, NodeFilter.SHOW_TEXT)
  const out: Text[] = []
  for (let n = w.nextNode(); n; n = w.nextNode()) if (r.intersectsNode(n)) out.push(n as Text)
  return out
}

/**
 * The person's own mark: one naming them. A mark naming no one is someone else's; the page is
 * not typed into until the signed-in person is known (`LiveDocEditor`), so their marks always
 * name them.
 */
const isMine = (el: Element | null | undefined, me: Me): el is HTMLElement =>
  !!el && !!me.by && el.getAttribute('data-kind') !== 'clavia' && el.getAttribute('data-by') === me.by

/** A sibling, past the empty text nodes editing leaves behind. */
function sib(n: Node, dir: 'prev' | 'next'): Node | null {
  let s = dir === 'prev' ? n.previousSibling : n.nextSibling
  while (s && s.nodeType === Node.TEXT_NODE && !s.textContent) s = dir === 'prev' ? s.previousSibling : s.nextSibling
  return s
}

/** True when the caret is in a list item on the page. */
export function inListItem(root: HTMLElement): boolean {
  const sel = window.getSelection()
  if (!sel?.rangeCount) return false
  const n = sel.getRangeAt(0).startContainer
  const li = (n.nodeType === Node.TEXT_NODE ? n.parentElement : (n as Element))?.closest('li')
  return !!li && root.contains(li)
}

/** True when the node is inside the person's own insertion. */
export const inOwnInsertion = (n: Node, me: Me) => isMine((n.nodeType === Node.TEXT_NODE ? n.parentElement : (n as Element))?.closest('ins.tc'), me)

/** Two deletions are one only when both are, or both are not, inside the same insertion of Clavia's. */
const sameIn = (a: HTMLElement, b: HTMLElement) => (a.dataset.in ?? '') === (b.dataset.in ?? '')

const ownMark = (n: Node | null, tag: 'ins' | 'del', me: Me): n is HTMLElement => n instanceof HTMLElement && n.matches(`${tag}.tc`) && isMine(n, me)

/** A new mark naming the person and the moment (`liveDocMd.ts` keeps these through a save). */
function markEl(tag: 'ins' | 'del', me: Me): HTMLElement {
  const el = document.createElement(tag)
  el.className = 'tc'
  if (me.by) el.dataset.by = me.by
  if (me.name?.trim()) el.dataset.name = me.name.trim()
  el.dataset.at = String(Date.now())
  return el
}

/** The tracked-change mark a node is in (`ins.tc` or `del.tc`), or null. */
const markOf = (n: Node, tag: 'ins' | 'del') => (n.nodeType === Node.TEXT_NODE ? n.parentElement : (n as Element))?.closest(`${tag}.tc`) ?? null

/** True when the caret is in, or right next to, a tracked mark (Clavia's or a person's): where the browser would type into it. */
export function nearMark(r: Range): boolean {
  const c = r.startContainer
  if (markOf(c, 'ins') || markOf(c, 'del')) return true
  const isMark = (n: Node | null) => n instanceof HTMLElement && n.matches('ins.tc, del.tc')
  if (c.nodeType === Node.TEXT_NODE) {
    return (r.startOffset === 0 && isMark(sib(c, 'prev'))) || (r.startOffset === (c as Text).length && isMark(sib(c, 'next')))
  }
  return isMark(c.childNodes[r.startOffset - 1] ?? null) || isMark(c.childNodes[r.startOffset] ?? null)
}

/**
 * Words typed or pasted with Track changes off, next to a tracked mark: out of struck words
 * (just after them), and never inside an insertion, Clavia's or a person's: that is split in two
 * around the new words, which stay plain, so accepting or rejecting it leaves them as they are.
 */
export function insertPlain(range: Range, text: string, root: HTMLElement) {
  if (!text) return
  const del = markOf(range.startContainer, 'del')
  if (del && root.contains(del)) {
    range.setStartAfter(del)
    range.collapse(true)
  }
  const ins = markOf(range.startContainer, 'ins')
  if (ins && root.contains(ins)) {
    const tail = document.createRange()
    tail.setStart(range.startContainer, range.startOffset)
    tail.setEnd(ins, ins.childNodes.length)
    const after = ins.cloneNode(false) as HTMLElement
    after.appendChild(tail.extractContents())
    ins.after(after)
    if (!after.textContent) after.remove()
    const parent = ins.parentNode as Node
    const i = Array.from(parent.childNodes).indexOf(ins)
    if (ins.textContent) range.setStart(parent, i + 1)
    else {
      ins.remove()
      range.setStart(parent, i)
    }
    range.collapse(true)
  }
  const t = document.createTextNode(text)
  if (range.startContainer === root) {
    // straight into the page (it was empty): a paragraph holds it, as every block is an element
    const p = document.createElement('p')
    p.appendChild(t)
    range.insertNode(p)
  } else range.insertNode(t)
  setCaret(t, t.length)
}

/** True when the range holds any characters at all; false for a block's edge alone. */
export function holdsChars(r: Range): boolean {
  return textNodesIn(r).some((n) => (n === r.endContainer ? r.endOffset : n.length) > (n === r.startContainer ? r.startOffset : 0))
}

/** The block a node is in, for deleting: its list item, or the page's own block. */
function blockOf(root: HTMLElement, node: Node): HTMLElement | null {
  const el = node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as HTMLElement)
  const li = el?.closest('li')
  if (li && root.contains(li)) return li
  let top: Node | null = node
  while (top && top.parentNode !== root) top = top.parentNode
  return top instanceof HTMLElement ? top : null
}

/** True when the range runs from one block into another. */
export const crossesBlocks = (r: Range, root: HTMLElement) => blockOf(root, r.startContainer) !== blockOf(root, r.endContainer)

/**
 * Deletes the words in the range (Track changes off), except struck words, Clavia's or a
 * person's, shown or hidden: they are for accepting or rejecting, not typing away. Words in an
 * insertion go like any others. Leaves the caret
 * where the deleted words were; returns false when there was nothing but struck words to delete.
 *
 * A range over several blocks is deleted as the browser would (the blocks between go, the two
 * ends become one), with the struck words from it put back where the ends meet. A range
 * that reaches into a block shown as it is (a table, an image) is never deleted that way: only
 * the words outside such blocks go.
 */
export function deletePlain(r: Range, backward: boolean, root: HTMLElement): boolean {
  const first = blockOf(root, r.startContainer)
  const last = blockOf(root, r.endContainer)
  const fixed = Array.from(root.querySelectorAll('[contenteditable="false"]')).some((f) => r.intersectsNode(f))
  if (first && last && first !== last && !fixed && root.contains(first) && root.contains(last)) {
    // Clavia's struck words in reach, as they are (a part of one, when only part was selected)
    const kept = Array.from(r.cloneContents().querySelectorAll('del.tc')).filter((d) => d.textContent)
    // Where the two ends meet, held by a node inside the first block before anything goes: after
    // deleting, the range itself collapses to the page, after the first block, not inside it.
    let anchorParent: Node = r.startContainer
    let anchorPrev: ChildNode | null = null
    if (r.startContainer.nodeType === Node.TEXT_NODE) {
      const head = r.startContainer as Text
      if (r.startOffset < head.length) head.splitText(r.startOffset)
      anchorParent = head.parentNode as Node
      anchorPrev = head
    } else anchorPrev = (r.startContainer.childNodes[r.startOffset - 1] as ChildNode | undefined) ?? null
    r.deleteContents()
    const join = document.createTextNode('')
    if (anchorPrev?.parentNode) anchorPrev.after(join)
    else anchorParent.insertBefore(join, anchorParent.firstChild)
    const back = document.createDocumentFragment()
    back.append(...kept)
    join.after(back)
    // the two ends become one block: what is left of the last moves onto the first
    if (last.isConnected && last !== first) {
      first.append(...Array.from(last.childNodes).filter((n) => n.nodeName !== 'BR' || last.textContent))
      const list = last.parentElement
      last.remove()
      if (list && list !== root && /^(UL|OL)$/.test(list.nodeName) && !list.children.length) list.remove()
    }
    if (!first.textContent && !first.querySelector('br')) first.appendChild(document.createElement('br'))
    // the caret after the struck words put back, where typing goes next
    const at = kept.length ? kept[kept.length - 1] : join
    const parent = at.parentNode
    if (parent) setCaret(parent, Array.from(parent.childNodes).indexOf(at as ChildNode) + (kept.length ? 1 : 0))
    join.remove()
    return true
  }
  const marker = document.createTextNode('')
  const m = r.cloneRange()
  m.collapse(backward)
  m.insertNode(marker)
  let any = false
  for (const n of textNodesIn(r)) {
    const el = n.parentElement
    if (n === marker || !el || !root.contains(n) || el.closest('del.tc') || el.closest('[contenteditable="false"]')) continue
    const s = n === r.startContainer ? r.startOffset : 0
    const e = n === r.endContainer ? r.endOffset : n.length
    if (s >= e) continue
    n.deleteData(s, e - s)
    any = true
  }
  const parent = marker.parentNode
  if (!parent) {
    setCaret(root, 0)
    return any
  }
  const at = Array.from(parent.childNodes).indexOf(marker)
  marker.remove()
  setCaret(parent, Math.min(at, parent.childNodes.length))
  return any
}

/** True when the range holds a tracked mark (Clavia's or a person's), or touches one. */
export const touchesMark = (r: Range, root: HTMLElement) =>
  Array.from(root.querySelectorAll('ins.tc, del.tc')).some((m) => r.intersectsNode(m)) ||
  markOf(r.startContainer, 'del') !== null ||
  markOf(r.endContainer, 'del') !== null

/**
 * The words in the range are struck through instead of removed. Words in the person's own
 * insertion really go (there is nothing to keep of words never accepted); words already
 * struck, and a block shown as it is, are left alone. Words in someone else's insertion (or
 * Clavia's) are split out of it, struck between its halves. The caret ends where the browser
 * would leave it: before the struck words for Backspace, after them for Delete. `out.struck`
 * says whether anything was struck or removed.
 */
export function markDeleted(r: Range, backward: boolean, me: Me, root: HTMLElement, out?: { struck: boolean }): Range {
  const marker = document.createTextNode('')
  const m = r.cloneRange()
  m.collapse(backward)
  m.insertNode(marker)
  // what to strike in each text node, read before anything moves (splitting someone's insertion
  // moves nodes, and the range would follow them)
  const parts = textNodesIn(r).map((n) => ({ n, s: n === r.startContainer ? r.startOffset : 0, e: n === r.endContainer ? r.endOffset : n.length }))
  /** An emptied mark goes, keeping the caret's marker on the page. */
  const tidy = (x: HTMLElement) => {
    if (x.textContent || !x.parentNode) return
    if (x.contains(marker)) x.before(marker)
    x.remove()
  }
  for (const { n, s, e } of parts) {
    const el = n.parentElement
    if (n === marker || !el || !root.contains(n) || el.closest('del') || el.closest('[contenteditable="false"]')) continue
    if (s >= e) continue
    if (e < n.length) n.splitText(e)
    const mid = s > 0 ? n.splitText(s) : n
    if (out) out.struck = true
    const ins = el.closest('ins.tc')
    if (isMine(ins, me)) {
      mid.remove()
      tidy(ins)
      continue
    }
    let d: HTMLElement
    if (ins instanceof HTMLElement && root.contains(ins)) {
      // inside someone else's insertion (or Clavia's): theirs is split around the struck words,
      // which stand between the halves, so accepting or rejecting theirs never takes them along
      const tail = document.createRange()
      tail.setStartAfter(mid)
      tail.setEnd(ins, ins.childNodes.length)
      const after = ins.cloneNode(false) as HTMLElement
      after.appendChild(tail.extractContents())
      const piece = document.createRange()
      piece.setStartBefore(mid)
      piece.setEnd(ins, ins.childNodes.length)
      d = markEl('del', me)
      // inside Clavia's insertion: the struck words are Clavia's proposal, and go if it is rejected
      const at = ins.getAttribute('data-kind') === 'clavia' ? (ins.getAttribute('data-at') ?? '') : ''
      if (/^\d{1,15}$/.test(at)) d.dataset.in = at
      d.appendChild(piece.extractContents())
      ins.after(d)
      d.after(after)
      tidy(after)
      tidy(ins)
      const before = sib(d, 'prev')
      if (ownMark(before, 'del', me) && sameIn(before, d)) {
        while (d.firstChild) before.appendChild(d.firstChild)
        d.remove()
        d = before
      }
    } else {
      const prev = sib(mid, 'prev')
      if (ownMark(prev, 'del', me) && !prev.dataset.in) {
        d = prev
        d.appendChild(mid)
      } else {
        d = markEl('del', me)
        mid.before(d)
        d.appendChild(mid)
      }
    }
    // struck words right next to struck words are one deletion
    const next = sib(d, 'next')
    if (ownMark(next, 'del', me) && sameIn(next, d)) {
      while (next.firstChild) d.appendChild(next.firstChild)
      next.remove()
    }
  }
  const parent = marker.parentNode
  if (!parent) return setCaret(root, 0)
  const at = Array.from(parent.childNodes).indexOf(marker)
  marker.remove()
  return setCaret(parent, Math.min(at, parent.childNodes.length))
}

/**
 * Words typed with Track changes on: an insertion, or more of the person's own insertion. An
 * insertion never goes inside another: inside the person's own it is more of it (wherever the
 * caret sits in it, a text node or not), and inside someone else's that one is split in two
 * around the new words.
 */
export function insertTracked(range: Range, text: string, me: Me, root: HTMLElement) {
  if (!text) return
  const at = (r: Range) => (r.startContainer.nodeType === Node.TEXT_NODE ? r.startContainer.parentElement : (r.startContainer as Element))
  const own = at(range)?.closest('ins.tc')
  if (isMine(own, me) && root.contains(own)) {
    const c = range.startContainer
    if (c.nodeType === Node.TEXT_NODE) {
      const o = range.startOffset
      ;(c as Text).insertData(o, text)
      setCaret(c, o + text.length)
      return
    }
    // the caret sits on the insertion's element (after a deletion, or in an empty copy Enter made)
    const t = document.createTextNode(text)
    range.insertNode(t)
    setCaret(t, t.length)
    return
  }
  // never inside struck words: just after them
  const inDel = at(range)?.closest('del')
  if (inDel && root.contains(inDel)) {
    range.setStartAfter(inDel)
    range.collapse(true)
  }
  // inside someone else's insertion: theirs is split around the new words
  const theirs = at(range)?.closest('ins.tc')
  if (theirs && root.contains(theirs)) {
    const tail = document.createRange()
    tail.setStart(range.startContainer, range.startOffset)
    tail.setEnd(theirs, theirs.childNodes.length)
    const after = theirs.cloneNode(false) as HTMLElement
    after.appendChild(tail.extractContents())
    theirs.after(after)
    if (!after.textContent) after.remove()
    const parent = theirs.parentNode as Node
    const i = Array.from(parent.childNodes).indexOf(theirs)
    if (theirs.textContent) range.setStart(parent, i + 1)
    else {
      theirs.remove()
      range.setStart(parent, i)
    }
    range.collapse(true)
  }
  const sc = range.startContainer
  const before = sc.nodeType === Node.TEXT_NODE ? (range.startOffset === 0 ? sib(sc, 'prev') : null) : (sc.childNodes[range.startOffset - 1] ?? null)
  const prev = before && before.nodeType === Node.TEXT_NODE && !before.textContent ? sib(before, 'prev') : before
  if (ownMark(prev, 'ins', me)) {
    let t = prev.lastChild
    if (!t || t.nodeType !== Node.TEXT_NODE) t = prev.appendChild(document.createTextNode(''))
    ;(t as Text).appendData(text)
    setCaret(t, (t as Text).length)
    return
  }
  const ins = markEl('ins', me)
  const t = document.createTextNode(text)
  ins.appendChild(t)
  if (range.startContainer === root) {
    // straight into the page (it was empty): a paragraph holds it, as every block is an element
    const p = document.createElement('p')
    p.appendChild(ins)
    range.insertNode(p)
  } else range.insertNode(ins)
  setCaret(t, t.length)
}

/** The block the caret is in: its list item, or the page's paragraph or heading; null for anything else. */
function blockAt(root: HTMLElement, node: Node): HTMLElement | null {
  const el = node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as HTMLElement)
  const li = el?.closest('li')
  if (li && root.contains(li)) return li
  let top: Node | null = node
  while (top && top.parentNode !== root) top = top.parentNode
  return top instanceof HTMLElement && /^(P|H[1-6])$/.test(top.nodeName) ? top : null
}

/** The look the caret's words have: size spans, bold, italic, underline, strike, highlight (never a mark or a link). */
const LOOK = /^(SPAN|FONT|B|STRONG|I|EM|U|S|STRIKE|MARK)$/

/** The look elements around the caret inside its block, outermost first. */
function lookChain(block: HTMLElement, node: Node): HTMLElement[] {
  const chain: HTMLElement[] = []
  for (let el = node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as HTMLElement); el && el !== block; el = el.parentElement) {
    if (LOOK.test(el.nodeName)) chain.unshift(el)
  }
  return chain
}

/**
 * Splits the block at the caret, as Enter does: the words after the caret go to a new paragraph
 * (or list item) after it, with no `data-id` (it is a new block). The new block starts with a
 * copy of the look the caret was in (its size, bold, italic…), so words put there look like the
 * words they were pasted among; the words after the caret keep theirs too. Returns the new
 * block and the element to put words in.
 */
function splitBlock(root: HTMLElement, r: Range): { next: HTMLElement; at: Node } | null {
  const block = blockAt(root, r.startContainer)
  if (!block) return null
  const chain = lookChain(block, r.startContainer)
  const tail = document.createRange()
  tail.setStart(r.startContainer, r.startOffset)
  tail.setEnd(block, block.childNodes.length)
  const rest = tail.extractContents()
  const next = document.createElement(block.nodeName === 'LI' ? 'li' : 'p')
  let at: Node = next
  for (const el of chain) at = at.appendChild(el.cloneNode(false))
  next.appendChild(rest)
  block.after(next)
  if (!block.textContent && !block.querySelector('br')) block.appendChild(document.createElement('br'))
  return { next, at }
}

/**
 * Pasted or dropped words where Clavia has a mark: one paragraph per line as they came, the
 * first line at the caret, each further line in a new paragraph split off at the caret, in the
 * caret's look; all of it plain words (`insertPlain`).
 */
export function insertPlainLines(range: Range, text: string, root: HTMLElement) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n')
  if (lines[0]) insertPlain(range, lines[0], root)
  else setCaret(range.startContainer, range.startOffset)
  for (const line of lines.slice(1)) {
    const sel = window.getSelection()
    if (!sel?.rangeCount) return
    const r = sel.getRangeAt(0)
    const split = splitBlock(root, r)
    // not in a paragraph or list item (a block shown as it is): the line goes on with a space
    if (!split) {
      insertPlain(r, ` ${line}`, root)
      continue
    }
    const start = setCaret(split.at, 0)
    if (line) insertPlain(start, line, root)
    else if (!split.next.textContent && !split.next.querySelector('br')) {
      split.next.appendChild(document.createElement('br'))
      setCaret(split.at, 0)
    }
  }
}

/**
 * Pasted or dropped words with Track changes on, one paragraph per line as they came: the
 * first line at the caret, each further line in a new paragraph split off at the caret, in the
 * caret's look, each line an insertion. The paragraph breaks themselves are not tracked.
 */
export function insertTrackedLines(range: Range, text: string, me: Me, root: HTMLElement) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n')
  if (lines[0]) insertTracked(range, lines[0], me, root)
  else setCaret(range.startContainer, range.startOffset)
  for (const line of lines.slice(1)) {
    const sel = window.getSelection()
    if (!sel?.rangeCount) return
    const r = sel.getRangeAt(0)
    const split = splitBlock(root, r)
    // not in a paragraph or list item (a block shown as it is): the line goes on with a space
    if (!split) {
      insertTracked(r, ` ${line}`, me, root)
      continue
    }
    const start = setCaret(split.at, 0)
    if (line) insertTracked(start, line, me, root)
    else if (!split.next.textContent && !split.next.querySelector('br')) {
      split.next.appendChild(document.createElement('br'))
      setCaret(split.at, 0)
    }
  }
}

/**
 * Decrease indent (or Shift+Tab) in a list item: the item leaves its list and becomes a
 * paragraph right after it, its words and marks moved as they are; the items below it stay a
 * list after that paragraph. Done here, not with the browser's outdent, which turns tracked
 * marks into loose coloured spans. Only for the page's own lists (a list inside a list is shown
 * as it is). Returns false when the caret is not in such an item.
 */
export function outdentListItem(root: HTMLElement): boolean {
  const sel = window.getSelection()
  if (!sel?.rangeCount) return false
  const n = sel.getRangeAt(0).startContainer
  const li = (n.nodeType === Node.TEXT_NODE ? n.parentElement : (n as Element))?.closest('li')
  const list = li?.parentElement
  if (!li || !list || list.parentElement !== root || !/^(UL|OL)$/.test(list.nodeName)) return false
  // the caret as characters from the page's start: the words do not move in reading order
  const caret = caretOf(root)
  const p = document.createElement('p')
  p.append(...Array.from(li.childNodes))
  if (!p.childNodes.length) p.appendChild(document.createElement('br'))
  // the items after it stay a list, a new one (no id: it is a new block)
  const after = Array.from(list.children).slice(Array.from(list.children).indexOf(li) + 1)
  li.remove()
  list.after(p)
  if (after.length) {
    const below = document.createElement(list.nodeName.toLowerCase())
    below.append(...after)
    p.after(below)
  }
  if (!list.children.length) list.remove()
  placeCaret(root, caret)
  return true
}

/**
 * Underline or strike where the caret is, read off the page and not the browser's command
 * state: a tracked insertion is drawn underlined and a deletion struck, and those are marks,
 * not formatting.
 */
export function lookAt(node: Node | null, root: HTMLElement): { underline: boolean; strike: boolean } {
  const out = { underline: false, strike: false }
  for (let el = node instanceof HTMLElement ? node : (node?.parentElement ?? null); el && el !== root; el = el.parentElement) {
    if (el.matches('ins.tc, del.tc')) continue
    const deco = `${el.style.textDecoration} ${el.style.textDecorationLine}`
    if (el.nodeName === 'U' || /underline/.test(deco)) out.underline = true
    if (/^(S|STRIKE|DEL)$/.test(el.nodeName) || /line-through/.test(deco)) out.strike = true
  }
  return out
}

/**
 * Backspace at the start of a paragraph, or Delete at its end, joins it to the one next to it.
 * Done here, not by the browser: the browser drops the moved words' own size when it joins,
 * and here every run keeps its look. Paragraphs and headings only; lists are the browser's.
 * Returns false when this is not such a join.
 */
export function joinAtEdge(root: HTMLElement, back: boolean): boolean {
  const sel = window.getSelection()
  if (!sel?.rangeCount || !sel.isCollapsed) return false
  const r = sel.getRangeAt(0)
  let block: Node | null = r.startContainer
  while (block && block.parentNode !== root) block = block.parentNode
  if (!(block instanceof HTMLElement) || !/^(P|H[1-6])$/.test(block.nodeName)) return false
  const edge = document.createRange()
  if (back) {
    edge.setStart(block, 0)
    edge.setEnd(r.startContainer, r.startOffset)
  } else {
    edge.setStart(r.startContainer, r.startOffset)
    edge.setEnd(block, block.childNodes.length)
  }
  if (edge.toString() !== '') return false
  const other = back ? block.previousElementSibling : block.nextElementSibling
  // a block shown as it is is a DIV: never joined into
  if (!(other instanceof HTMLElement) || !/^(P|H[1-6])$/.test(other.nodeName)) return false
  const target = back ? other : block
  const source = back ? block : other
  // a trailing <br> only holds an empty line open
  if (target.lastChild?.nodeName === 'BR') target.lastChild.remove()
  const at = target.childNodes.length
  const moving = Array.from(source.childNodes).filter((n) => !(n.nodeName === 'BR' && !source.textContent))
  target.append(...moving)
  source.remove()
  if (!target.childNodes.length) target.appendChild(document.createElement('br'))
  setCaret(target, Math.min(at, target.childNodes.length))
  return true
}

/**
 * Takes off the tracked-change marks that hold no words (Enter copies the mark it was in into
 * the new paragraph), keeping the caret where it was: an empty mark is no change, and a screen
 * reader would announce it as one.
 */
export function dropEmptyMarks(root: HTMLElement) {
  const sel = window.getSelection()
  for (const m of Array.from(root.querySelectorAll('ins.tc, del.tc'))) {
    if (m.textContent) continue
    const parent = m.parentNode
    if (!parent) continue
    const holdsCaret = !!sel?.rangeCount && m.contains(sel.getRangeAt(0).startContainer)
    const i = Array.from(parent.childNodes).indexOf(m as ChildNode)
    m.replaceWith(...Array.from(m.childNodes))
    if (holdsCaret) setCaret(parent, Math.min(i, parent.childNodes.length))
  }
}

/**
 * Enter copies the paragraph it splits, `data-id` and all. Only the first keeps the id: the
 * copy is a new block, so a save never takes it for the one it came from.
 */
export function dedupeIds(root: HTMLElement) {
  const seen = new Set<string>()
  for (const el of Array.from(root.children) as HTMLElement[]) {
    const id = el.dataset.id
    if (!id) continue
    if (seen.has(id)) delete el.dataset.id
    else seen.add(id)
  }
}

/**
 * After Accept all or Reject all: paragraphs and list items left with no words go, unless the
 * page had them empty when it was drawn (a spacer line in the Word file, named in `keep`).
 * Splitting and joining paragraphs is not tracked, so this is what tidies up after it.
 */
export function dropNewEmptyBlocks(root: HTMLElement, keep: Set<string>) {
  const empty = (el: Element) => !el.textContent?.trim() && !el.querySelector('img')
  for (const el of Array.from(root.children) as HTMLElement[]) {
    if (el.getAttribute('contenteditable') === 'false') continue
    if (el.nodeName === 'UL' || el.nodeName === 'OL') {
      for (const li of Array.from(el.children)) if (li.nodeName === 'LI' && empty(li)) li.remove()
      if (!el.children.length) el.remove()
    } else if (/^(P|H[1-6]|DIV|BLOCKQUOTE)$/.test(el.nodeName) && empty(el) && !(el.dataset.id && keep.has(el.dataset.id))) el.remove()
  }
  if (!root.children.length) root.innerHTML = '<p><br></p>'
}

/** The caret as a count of characters from the page's start, which survives redrawing the page. */
export function caretOf(root: HTMLElement): number {
  const sel = window.getSelection()
  if (!sel?.rangeCount || !root.contains(sel.getRangeAt(0).startContainer)) return -1
  const r = document.createRange()
  r.selectNodeContents(root)
  r.setEnd(sel.getRangeAt(0).startContainer, sel.getRangeAt(0).startOffset)
  return r.toString().length
}

export function placeCaret(root: HTMLElement, at: number) {
  if (at < 0) return
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let left = at
  let last: Text | null = null
  for (let n = w.nextNode() as Text | null; n; n = w.nextNode() as Text | null) {
    last = n
    if (left <= n.length) {
      // never inside a spacer the caret cannot enter (a tab gap, LB-537): beside it, on the near side.
      // Its spaces still count, so a caret just after one comes back just after it.
      const gap = n.parentElement?.closest('.rqp-gap')
      if (gap && root.contains(gap) && gap.parentNode) {
        const i = Array.from(gap.parentNode.childNodes).indexOf(gap as ChildNode)
        setCaret(gap.parentNode, left === 0 ? i : i + 1)
        return
      }
      setCaret(n, left)
      return
    }
    left -= n.length
  }
  if (last) setCaret(last, last.length)
}

/** A change on the page, as the list shows it: its marks are the page's own elements. Clavia's only (`claviaOnly`). */
export type PageChange = Omit<Change, 'els' | 'within'> & { els: (HTMLElement & ResolvableNode)[]; within: HTMLElement[] }

/**
 * Accepts or rejects changes on the page. A person's deletion made inside Clavia's insertion
 * (`data-in`) belongs with it: rejecting Clavia's change takes it away too, and accepting
 * Clavia's change leaves it as the person's own deletion. Rejecting that person's deletion puts
 * its words back inside Clavia's insertion, never as plain words. Returns how many marks went.
 */
export function resolveOnPage(list: PageChange[], how: 'accept' | 'reject', root: HTMLElement): number {
  let n = 0
  for (const c of list) {
    for (const el of c.els) {
      const type = markType(el as unknown as MiniNode)
      if (!type || !root.contains(el)) continue
      n++
      if (type === 'del' && how === 'reject' && el.dataset.in && el.dataset.kind !== 'clavia') {
        giveBack(el, root)
        continue
      }
      if (decide(type, how) === 'unwrap') el.replaceWith(...Array.from(el.childNodes))
      else el.remove()
    }
    if (c.author.kind !== 'clavia') continue
    for (const w of c.within) {
      if (!root.contains(w)) continue
      n++
      if (how === 'reject') w.remove()
      else delete w.dataset.in
    }
  }
  return n
}

/** A person's deletion inside Clavia's insertion, rejected: its words go back into that insertion. */
function giveBack(del: HTMLElement, root: HTMLElement) {
  const at = del.dataset.in ?? ''
  const isHalf = (x: Node | null): x is HTMLElement =>
    x instanceof HTMLElement && x.matches('ins.tc') && x.getAttribute('data-kind') === 'clavia' && x.getAttribute('data-at') === at
  const prev = sib(del, 'prev')
  const next = sib(del, 'next')
  if (isHalf(prev)) prev.append(...Array.from(del.childNodes))
  else if (isHalf(next)) next.prepend(...Array.from(del.childNodes))
  else {
    // no half of it beside: an insertion of Clavia's like it holds the words
    const like = /^\d{1,15}$/.test(at) ? root.querySelector(`ins.tc[data-kind="clavia"][data-at="${at}"]`) : null
    if (like) {
      const ins = like.cloneNode(false) as HTMLElement
      ins.append(...Array.from(del.childNodes))
      del.replaceWith(ins)
      return
    }
    del.replaceWith(...Array.from(del.childNodes))
    return
  }
  del.remove()
}
export const pageChanges = (root: HTMLElement) => claviaOnly(listChanges(root as unknown as MiniNode)) as unknown as PageChange[]
/** People's tracked edits on the page (`peopleOnly`): for Accept all and Reject all tracked edits. */
export const peopleChanges = (root: HTMLElement) => peopleOnly(listChanges(root as unknown as MiniNode)) as unknown as PageChange[]

/** The page's top-level blocks the selection touches: alignment and indent apply to these. */
export function selectedBlocks(root: HTMLElement): HTMLElement[] {
  const sel = window.getSelection()
  if (!sel?.rangeCount) return []
  const r = sel.getRangeAt(0)
  if (!root.contains(r.commonAncestorContainer)) return []
  return Array.from(root.children).filter((el): el is HTMLElement => el instanceof HTMLElement && r.intersectsNode(el))
}

/** True when an element's own style has a background colour (a highlight), not none or transparent. */
const hasBg = (el: HTMLElement) => {
  const bg = el.style.backgroundColor
  return !!bg && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(bg)
}

/** The highlight the caret is in: a `<mark>`, or any element with a background colour of its own. */
export function highlightAt(node: Node | null, root: HTMLElement): HTMLElement | null {
  for (let el = node instanceof HTMLElement ? node : (node?.parentElement ?? null); el && el !== root; el = el.parentElement) {
    if (el.nodeName === 'MARK' || hasBg(el)) return el
  }
  return null
}

/**
 * Highlight on: the selected words are wrapped in `<mark>`, inside whatever bold or italic
 * they are in, so the highlight is never set on that element (where it was lost). Words next
 * to a highlight join it.
 */
export function wrapHighlight(r: Range, root: HTMLElement) {
  const done: HTMLElement[] = []
  for (const n of textNodesIn(r)) {
    const el = n.parentElement
    if (!el || !root.contains(n) || el.closest('[contenteditable="false"]') || highlightAt(n, root)) continue
    const s = n === r.startContainer ? r.startOffset : 0
    const e = n === r.endContainer ? r.endOffset : n.length
    if (s >= e) continue
    if (e < n.length) n.splitText(e)
    const mid = s > 0 ? n.splitText(s) : n
    const prev = sib(mid, 'prev')
    if (prev instanceof HTMLElement && prev.nodeName === 'MARK') {
      prev.appendChild(mid)
      done.push(prev)
      continue
    }
    const m = document.createElement('mark')
    mid.before(m)
    m.appendChild(mid)
    done.push(m)
  }
  if (done.length) {
    const sel = window.getSelection()
    const out = document.createRange()
    out.setStartBefore(done[0])
    out.setEndAfter(done[done.length - 1])
    sel?.removeAllRanges()
    sel?.addRange(out)
  }
}

/** Highlight off: every highlight the selection touches is taken off, whole. */
export function clearHighlight(r: Range, root: HTMLElement) {
  for (const n of textNodesIn(r)) {
    for (let h = highlightAt(n, root); h; h = highlightAt(n, root)) {
      if (h.nodeName === 'MARK') h.replaceWith(...Array.from(h.childNodes))
      else h.style.backgroundColor = ''
    }
  }
}
