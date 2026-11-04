// A template's unfilled blanks, marked on the page (LB-464).
//
// A blank the request did not fill is left in the document as its own label in square brackets,
// "[Effective date]", for somebody to fill in by hand (legal-template.f.field-list). The
// prototype marks each one (proto:src/intake-docs.js "blank = (x) => `<mark>[${x}]</mark>`",
// drawn by `.rqp-page mark`), so it is not missed.
//
// `CSS.highlights`, as the comments pane's quote mark is: the page's words are tenant text drawn
// as TEXT, and the live editor's words are what gets saved, so nothing is wrapped and no DOM is
// touched. Feature-detected; where it is missing the page reads as before.
import { useEffect } from 'react'

/** The highlight registry's name. `::highlight(rqp-blank)` in clavia.css. */
export const BLANK_HIGHLIGHT = 'rqp-blank'

/** A label in square brackets on one line: no nested brackets, at most 60 characters inside. */
const BLANK = /\[[^[\]\n]{1,60}\]/g

/** Where each blank sits in a run of text, as [start, end) offsets. */
export function blankSpans(text: string): [number, number][] {
  const out: [number, number][] = []
  for (const m of text.matchAll(BLANK)) {
    // a citation or a footnote mark ("[1]", "[a]") is not a blank: a label has a letter and is
    // more than one character
    const inner = m[0].slice(1, -1).trim()
    if (inner.length < 2 || !/[A-Za-z]/.test(inner)) continue
    out.push([m.index, m.index + m[0].length])
  }
  return out
}

function rangesIn(root: HTMLElement, within: string): Range[] {
  const ranges: Range[] = []
  root.querySelectorAll<HTMLElement>(within).forEach((box) => {
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT)
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      for (const [s, e] of blankSpans(n.textContent ?? '')) {
        const r = document.createRange()
        r.setStart(n, s)
        r.setEnd(n, e)
        ranges.push(r)
      }
    }
  })
  return ranges
}

/**
 * Marks the blanks in every `within` box under `root` while it is mounted, again whenever its
 * words change. `root` is an element that stays put (the request page), so a document opened,
 * switched or edited later is still seen.
 */
export function useBlankMarks(root: HTMLElement | null, within: string) {
  useEffect(() => {
    const registry = typeof CSS !== 'undefined' ? CSS.highlights : undefined
    if (!registry || !root) return
    // at most one paint every 60ms (typing, a document loading), on a timer rather than a frame,
    // which a tab in the background never gets
    let timer = 0
    const paint = () => {
      // a paint already waiting covers this change too, so a long stream of changes still paints
      if (timer) return
      timer = window.setTimeout(() => {
        timer = 0
        const ranges = rangesIn(root, within)
        if (ranges.length) registry.set(BLANK_HIGHLIGHT, new Highlight(...ranges))
        else registry.delete(BLANK_HIGHLIGHT)
      }, 60)
    }
    paint()
    const watch = new MutationObserver(paint)
    watch.observe(root, { childList: true, subtree: true, characterData: true })
    return () => {
      watch.disconnect()
      window.clearTimeout(timer)
      registry.delete(BLANK_HIGHLIGHT)
    }
  }, [root, within])
}
