// Marking what a playbook search found, as the reference marks it (playbook-view.js paintHits,
// stepHit, layMirror; LB-207). The words sit in fields, and a field cannot colour part of its
// text, so each field with a match gets a sheet laid exactly over it — same type, same wrapping,
// its own text invisible — carrying only the marks (.pbv-hl, clavia.css). Plain text (the clause
// list, and a playbook that reads only) is marked by the browser's own highlight (pbv-find).
import { useEffect, useRef, useState, type RefObject } from 'react'

/** Where `q` (already lower case) sits in `text`, as [start, end] pairs, never overlapping. */
export function matchSpans(text: string, q: string): [number, number][] {
  const out: [number, number][] = []
  if (!q) return out
  const low = text.toLowerCase()
  for (let i = 0, at = low.indexOf(q); at >= 0; i = at + q.length, at = low.indexOf(q, i)) out.push([at, at + q.length])
  return out
}

/** The count beside the search box, in the reference's words (playbook-view.js findCt). */
export function findCount(q: string, shown: number, total: number, marks: number, cur: number): string {
  if (!q) return ''
  if (!shown) return 'No matches'
  if (!marks) return `${shown} of ${total}`
  return cur >= 0 ? `${cur + 1} of ${marks}` : `${marks} ${marks === 1 ? 'match' : 'matches'}`
}

const FIELDS = 'input.pbv-sec-t, input.pbv-cl-t, textarea.pbv-pos-t'
const PLAIN_SHEET = 'h2.pbv-sec-t, h3.pbv-cl-t, p.pbv-pos-t'
const PLAIN_LIST = '.pbv-idx-t, .pbv-idx-sec-name'
const SHEET = 'pbv-hl'

/** What a mirror needs from its field, read once, before anything is written (LB-835). */
type Laid = {
  f: HTMLInputElement | HTMLTextAreaElement
  parent: Element
  spans: [number, number][]
  left: number
  top: number
  width: number
  height: number
  font: string
  letterSpacing: string
  padding: string
  textAlign: string
}

/** The mirror for one field, built from the measurement `paint()`'s first pass already took. */
function buildMirror(l: Laid): HTMLElement {
  const m = document.createElement('div')
  m.className = SHEET
  m.setAttribute('aria-hidden', 'true')
  let i = 0
  for (const [a, b] of l.spans) {
    m.append(l.f.value.slice(i, a))
    const mark = document.createElement('mark')
    mark.textContent = l.f.value.slice(a, b)
    m.append(mark)
    i = b
  }
  m.append(l.f.value.slice(i))
  Object.assign(m.style, {
    left: `${l.left}px`,
    top: `${l.top}px`,
    width: `${l.width}px`,
    height: `${l.height}px`,
    font: l.font,
    letterSpacing: l.letterSpacing,
    padding: l.padding,
    textAlign: l.textAlign,
    whiteSpace: l.f.tagName === 'TEXTAREA' ? 'pre-wrap' : 'pre',
  })
  return m
}

function clear(sheet: HTMLElement | null) {
  sheet?.querySelectorAll(`.${SHEET}`).forEach((m) => m.remove())
  // the browser's own highlight, where it has one
  ;(globalThis as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights?.delete('pbv-find')
}

/**
 * Lays the marks for `q` and returns them in reading order.
 *
 * A field's `offsetLeft`/`offsetWidth`/… and `getComputedStyle` force the browser to recompute
 * layout; inserting a mirror does too. Reading one field right after inserting another's mirror
 * (the old code: measure, insert, measure, insert, …) forces one full layout recompute per
 * matching field — on a 100-clause playbook that can be hundreds, and it is why the first
 * keystroke froze the sheet (LB-835). Measuring every field first, then inserting every mirror,
 * forces at most one recompute for the reads and one for the writes, however many fields match.
 */
export function paint(sheet: HTMLElement, list: HTMLElement | null, q: string): HTMLElement[] {
  clear(sheet)
  if (!q) return []
  // pass 1: read every field's layout before any mirror is inserted
  const laid: Laid[] = []
  for (const f of sheet.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(FIELDS)) {
    const spans = matchSpans(f.value, q)
    const parent = f.offsetParent
    if (!spans.length || !parent) continue
    const cs = getComputedStyle(f)
    laid.push({
      f,
      parent,
      spans,
      left: f.offsetLeft,
      top: f.offsetTop,
      width: f.offsetWidth,
      height: f.offsetHeight,
      font: cs.font,
      letterSpacing: cs.letterSpacing,
      padding: cs.padding,
      textAlign: cs.textAlign,
    })
  }
  // pass 2: insert every mirror where pass 1 already found its parent; nothing here reads layout
  for (const l of laid) l.parent.append(buildMirror(l))
  const marks = [...sheet.querySelectorAll<HTMLElement>(`.${SHEET} mark`)].sort((a, b) =>
    a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
  )
  const Hl = (globalThis as { Highlight?: new (...r: Range[]) => unknown }).Highlight
  const reg = (globalThis as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights
  if (Hl && reg) {
    const ranges: Range[] = []
    const plain = [...(list?.querySelectorAll<HTMLElement>(PLAIN_LIST) ?? []), ...sheet.querySelectorAll<HTMLElement>(PLAIN_SHEET)]
    for (const el of plain) {
      const node = el.firstChild
      if (!node || node.nodeType !== Node.TEXT_NODE || !el.offsetParent) continue
      for (const [a, b] of matchSpans((node as Text).data, q)) {
        const r = new Range()
        r.setStart(node, a)
        r.setEnd(node, b)
        ranges.push(r)
      }
    }
    if (ranges.length) reg.set('pbv-find', new Hl(...ranges))
  }
  return marks
}

/**
 * The marks for a search over the playbook sheet: laid when the search or the playbook changes,
 * and again when the sheet rewraps or is typed in. `step` moves to the next (1) or previous (-1)
 * match, as Enter and Shift+Enter do, and brings it to the middle of `scroll`.
 */
export function useFindMarks(
  sheet: RefObject<HTMLElement | null>,
  list: RefObject<HTMLElement | null>,
  scroll: RefObject<HTMLElement | null>,
  q: string,
  repaintKey: unknown,
) {
  // what was marked and the match you are on; `view` is what the count beside the box shows
  const found = useRef({ marks: [] as HTMLElement[], cur: -1, q: '' })
  const [view, setView] = useState({ n: 0, cur: -1 })

  useEffect(() => {
    const el = sheet.current
    if (!el) return
    let raf = 0
    const lay = () => {
      raf = 0
      const f = found.current
      // a new search starts at no match chosen
      if (f.q !== q) {
        f.q = q
        f.cur = -1
      }
      f.marks = paint(el, list.current, q)
      if (f.cur >= f.marks.length) f.cur = -1
      f.marks[f.cur]?.classList.add('is-cur')
      setView({ n: f.marks.length, cur: f.cur })
    }
    const later = () => {
      if (!raf) raf = requestAnimationFrame(lay)
    }
    // laid once React has drawn the clauses the search keeps (folded ones open while searching)
    const t = setTimeout(lay, 0)
    const ro = q && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(later) : null
    ro?.observe(el)
    if (q) el.addEventListener('input', later)
    return () => {
      clearTimeout(t)
      ro?.disconnect()
      el.removeEventListener('input', later)
      cancelAnimationFrame(raf)
      clear(el)
    }
  }, [sheet, list, q, repaintKey])

  const step = (d: 1 | -1) => {
    const f = found.current
    const all = f.marks
    if (!all.length) return
    all[f.cur]?.classList.remove('is-cur')
    f.cur = Math.max(0, (f.cur + d + all.length) % all.length)
    const m = all[f.cur]!
    m.classList.add('is-cur')
    setView({ n: all.length, cur: f.cur })
    const sc = scroll.current
    if (sc) {
      const r = m.getBoundingClientRect()
      const box = sc.getBoundingClientRect()
      sc.scrollTo({ top: sc.scrollTop + r.top - box.top - box.height / 2, behavior: 'smooth' })
    }
  }

  return { n: view.n, cur: view.cur, step }
}
