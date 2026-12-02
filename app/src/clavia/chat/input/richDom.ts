// Drawing a doc into a contenteditable root and reading it back, as the chat input prototype's #ta
// does (`render`, `ser`, `posOf`, `sel`, `point` in prototype/chat-input-v1/chat-input.html, LB-1562).
// The browser edits the root freely (it may add <div>, <br> or a no-break space), so reading never
// trusts the shape it drew: it walks whatever is there. Every offset is a plain-text offset, the
// same units as richDoc.ts, so `caretOffset(root)` is an index into `plainText(readDoc(root))`.
import { normalize } from './richDoc'
import type { Doc, Mention, MentionKind, Offset, Seg } from './types'

export const PILL_CLASS = 'ri-pill'
const ZW = /[​﻿]/
const ZW_G = /[​﻿]/g
const clean = (s: string) => s.replace(ZW_G, '').replace(/ /g, ' ')
const BLOCK = new Set(['DIV', 'P', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'PRE'])

/** A pill as the box draws it: not editable, so the caret steps over it and Backspace takes it whole. */
export function pillElement(m: Mention, iconHtml: (m: Mention) => string): HTMLSpanElement {
  const s = document.createElement('span')
  s.className = PILL_CLASS
  s.contentEditable = 'false'
  s.dataset.kind = m.kind
  s.dataset.id = m.id
  s.dataset.label = m.label
  if (m.sub) {
    s.dataset.sub = m.sub
    s.title = m.sub
  }
  const ic = document.createElement('span')
  ic.className = 'ri-pill-ic'
  ic.innerHTML = iconHtml(m)
  const t = document.createElement('span')
  t.className = 'ri-pill-t'
  t.textContent = m.label
  s.append(ic, t)
  return s
}

/** Draw the doc, replacing whatever the root holds. An empty doc leaves the root truly empty, so `:empty` shows the placeholder. */
export function renderDoc(root: HTMLElement, doc: Doc, iconHtml: (m: Mention) => string): void {
  root.textContent = ''
  for (const s of doc) root.appendChild(s.t === 'text' ? document.createTextNode(s.v) : pillElement(s.m, iconHtml))
  const last = doc[doc.length - 1]
  // a caret after a non-editable pill at the very end has no text to sit in; give it one it cannot see
  if (last?.t === 'mention') root.appendChild(document.createTextNode('​'))
  // a trailing newline draws no line of its own in pre-wrap; this <br> holds the empty last line
  if (last?.t === 'text' && last.v.endsWith('\n')) {
    const br = document.createElement('br')
    br.setAttribute('data-ri-end', '')
    root.appendChild(br)
  }
}

// ---- the walk: what the root reads as, piece by piece, with where each piece sits ----

type Pos = [Node, number]
type Atom =
  | { k: 'text'; node: Text; start: number; len: number }
  | { k: 'pill'; el: HTMLElement; start: number; len: number; m: Mention }
  | { k: 'br'; el: Element; start: number; len: 1 }
  /** a newline the layout makes (a block's edge); `before` is where the previous line ends, `after` where the next begins */
  | { k: 'nl'; before: Pos; after: Pos; start: number; len: 1 }

const indexIn = (n: Node) => Array.prototype.indexOf.call(n.parentNode!.childNodes, n) as number
const beforeNode = (n: Node): Pos => [n.parentNode!, indexIn(n)]
const afterNode = (n: Node): Pos => {
  const next = n.nextSibling
  // after a pill, sit in the text that follows it, so typing joins that text
  if (next && next.nodeType === 3) return [next, 0]
  return [n.parentNode!, indexIn(n) + 1]
}

const isPill = (n: Node): boolean =>
  n.nodeType === 1 && (n as HTMLElement).classList.contains(PILL_CLASS) && !!(n as HTMLElement).dataset.kind

const pillMention = (el: HTMLElement): Mention => {
  const m: Mention = { kind: el.dataset.kind as MentionKind, id: el.dataset.id ?? '', label: el.dataset.label ?? el.textContent ?? '' }
  if (el.dataset.sub) m.sub = el.dataset.sub
  return m
}

/** A <br> that only holds a line open: the last thing in its block (the browser's `<div><br></div>`, or ours). */
function isPlaceholderBr(br: Element, root: Node): boolean {
  if (br.hasAttribute('data-ri-end')) return true
  const parent = br.parentNode
  if (!parent || (parent !== root && !BLOCK.has(parent.nodeName))) return false
  for (let n = br.nextSibling; n; n = n.nextSibling) {
    if (n.nodeType === 3 && !clean((n as Text).data)) continue
    return false
  }
  return true
}

function walk(root: HTMLElement): { atoms: Atom[]; length: number } {
  const atoms: Atom[] = []
  let at = 0
  // a line is open that the next block (or text after a block) must break from; an empty block
  // (`<div><br></div>`) still takes its line
  let lineOpen = false
  let pending: Pos | null = null // a block just closed: the line ends here

  const push = (a: Atom, text: string) => {
    atoms.push(a)
    at += a.len
    if (text) lineOpen = !text.endsWith('\n')
  }
  const flush = (next: Pos) => {
    if (pending && lineOpen) push({ k: 'nl', before: pending, after: next, start: at, len: 1 }, '\n')
    pending = null
  }

  const visit = (parent: Node) => {
    for (const c of Array.from(parent.childNodes)) {
      if (c.nodeType === 3) {
        const v = clean((c as Text).data)
        if (!v) continue
        flush([c, 0])
        push({ k: 'text', node: c as Text, start: at, len: v.length }, v)
      } else if (c.nodeType === 1) {
        const el = c as HTMLElement
        if (isPill(el)) {
          flush(beforeNode(el))
          const m = pillMention(el)
          push({ k: 'pill', el, start: at, len: 1 + m.label.length, m }, '@')
        } else if (el.nodeName === 'BR') {
          if (isPlaceholderBr(el, root)) continue
          flush(beforeNode(el))
          push({ k: 'br', el, start: at, len: 1 }, '\n')
        } else if (BLOCK.has(el.nodeName)) {
          // a block starts a new line, unless the text before already ended one
          pending = null
          if (lineOpen) push({ k: 'nl', before: beforeNode(el), after: [el, 0], start: at, len: 1 }, '\n')
          visit(el)
          pending = [el, el.childNodes.length]
          lineOpen = true
        } else visit(el)
      }
    }
  }
  visit(root)
  return { atoms, length: at }
}

/** The root as a doc. Robust to the browser's <div>, <br> and no-break spaces; zero-width spaces are dropped. */
export function readDoc(root: HTMLElement): Doc {
  const segs: Seg[] = []
  for (const a of walk(root).atoms) {
    if (a.k === 'text') segs.push({ t: 'text', v: clean(a.node.data) })
    else if (a.k === 'pill') segs.push({ t: 'mention', m: a.m })
    else segs.push({ t: 'text', v: '\n' })
  }
  return normalize(segs)
}

// the raw index in a text node's data where `k` cleaned characters have passed
function rawIndex(raw: string, k: number): number {
  let n = 0
  for (let i = 0; i < raw.length; i++) {
    if (n === k) return i
    if (!ZW.test(raw[i])) n++
  }
  return raw.length
}

/** The DOM point for a plain-text offset; inside a pill snaps to after it. */
export function pointAt(root: HTMLElement, offset: Offset): Pos {
  const { atoms, length } = walk(root)
  const o = Math.max(0, Math.min(length, offset))
  for (const a of atoms) {
    const end = a.start + a.len
    if (a.k === 'text') {
      if (o >= a.start && o <= end) return [a.node, rawIndex(a.node.data, o - a.start)]
    } else if (a.k === 'pill') {
      if (o === a.start) return beforeNode(a.el)
      if (o > a.start && o < end) return afterNode(a.el)
    } else if (a.k === 'br') {
      if (o === a.start) return beforeNode(a.el)
      if (o === end) return [a.el.parentNode!, indexIn(a.el) + 1]
    } else {
      if (o === a.start) return a.before
      if (o === end) return a.after
    }
  }
  const last = atoms[atoms.length - 1]
  if (!last) return [root, 0]
  if (last.k === 'text') return [last.node, last.node.data.length]
  if (last.k === 'pill') return afterNode(last.el)
  if (last.k === 'br') return [last.el.parentNode!, indexIn(last.el) + 1]
  return last.after
}

const pillAround = (root: HTMLElement, n: Node): HTMLElement | null => {
  for (let x: Node | null = n; x && x !== root; x = x.parentNode) if (isPill(x)) return x as HTMLElement
  return null
}

/** The plain-text offset of a DOM point in the root. A point inside a pill reads as its start or end, by `bias`. */
export function offsetOfPoint(root: HTMLElement, node: Node, off: number, bias: 'start' | 'end' = 'end'): Offset {
  const { atoms, length } = walk(root)
  const pill = pillAround(root, node)
  if (pill) {
    const a = atoms.find((x) => x.k === 'pill' && x.el === pill)
    if (a) return bias === 'start' ? a.start : a.start + a.len
  }
  if (node.nodeType === 3) {
    const a = atoms.find((x) => x.k === 'text' && x.node === node)
    if (a) return a.start + clean((node as Text).data.slice(0, off)).length
  }
  // an element point (or an empty text node): the first piece that starts at or after it
  const r = document.createRange()
  r.setStart(node, off)
  r.collapse(true)
  for (const a of atoms) {
    const p: Pos = a.k === 'text' ? [a.node, 0] : a.k === 'nl' ? a.before : beforeNode(a.el)
    if (r.comparePoint(p[0], p[1]) >= 0) return a.start
  }
  return length
}

/** The selection in the root as [start, end] offsets, or null when the selection is elsewhere. */
export function selectionOffsets(root: HTMLElement): [Offset, Offset] | null {
  const sel = root.ownerDocument.getSelection()
  if (!sel || !sel.rangeCount) return null
  const r = sel.getRangeAt(0)
  if (!root.contains(r.startContainer) || !root.contains(r.endContainer)) return null
  const a = offsetOfPoint(root, r.startContainer, r.startOffset, 'start')
  const b = r.collapsed ? a : offsetOfPoint(root, r.endContainer, r.endOffset, 'end')
  return [Math.min(a, b), Math.max(a, b)]
}

/** The caret (the selection's start) as an offset; the end of the text when the selection is not in the root, as the prototype's `sel()`. */
export function caretOffset(root: HTMLElement): Offset {
  return selectionOffsets(root)?.[0] ?? walk(root).length
}

/** Select [from, to) in the root (a caret when `to` is left out). */
export function setSelection(root: HTMLElement, from: Offset, to: Offset = from): void {
  const sel = root.ownerDocument.getSelection()
  if (!sel) return
  const [n1, o1] = pointAt(root, Math.min(from, to))
  const [n2, o2] = pointAt(root, Math.max(from, to))
  const r = document.createRange()
  r.setStart(n1, o1)
  r.setEnd(n2, o2)
  sel.removeAllRanges()
  sel.addRange(r)
}

export const setCaret = (root: HTMLElement, offset: Offset): void => setSelection(root, offset, offset)

/** The plain-text length the root reads as. */
export const domLength = (root: HTMLElement): number => walk(root).length

export interface CaretRect {
  top: number
  left: number
  height: number
}

/** Where an offset sits on screen (viewport coordinates), for placing the @ menu; as the prototype's `caretXY`. */
export function rectAtOffset(root: HTMLElement, offset: Offset): CaretRect {
  const [node, off] = pointAt(root, offset)
  const r = document.createRange()
  r.setStart(node, off)
  r.collapse(true)
  const rc = r.getClientRects?.()[0]
  if (rc && (rc.height || rc.left || rc.top)) return { top: rc.top, left: rc.left, height: rc.height }
  // a collapsed range between elements has no box: use the neighbour's edge
  if (node.nodeType === 1) {
    const prev = node.childNodes[off - 1] as Element | undefined
    const next = node.childNodes[off] as Element | undefined
    const n = prev?.getBoundingClientRect ? prev : next?.getBoundingClientRect ? next : undefined
    if (n) {
      const b = n.getBoundingClientRect()
      if (b.height) return { top: b.top, left: n === prev ? b.right : b.left, height: b.height }
    }
  }
  const b = root.getBoundingClientRect()
  return { top: b.top, left: b.left + 10, height: 22 }
}
