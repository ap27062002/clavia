// Area D — what the Comments button, the pane and the suggestion marks share: opening the pane with one
// side open at a time, finding a thread's words in the wording, and lighting them.
import { useCallback } from 'react'
import { toast } from 'sonner'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { REVIEW_UNDO_MS } from '@/clavia/templates/api/review'
import { usePage, type SideTab } from '@/clavia/templates/page/context'

/** The side tab the pane folded away, to bring back when it closes (prototype: "the comments fold the field list away"). */
let sideBefore: SideTab | null = null

/**
 * Opens or closes the Comments pane. One side open at a time (legal-template.r.one-side-open-at-a-time):
 * opening it folds the side panel away, closing it brings that tab back.
 */
export function useCommentsToggle() {
  const { commentsOpen, setCommentsOpen, sideTab, setSideTab } = usePage()
  return useCallback(
    (open: boolean) => {
      if (open === commentsOpen) return
      if (open) {
        sideBefore = sideTab
        if (sideTab) setSideTab(null)
      } else if (sideBefore) {
        setSideTab(sideBefore)
        sideBefore = null
      }
      setCommentsOpen(open)
    },
    [commentsOpen, setCommentsOpen, sideTab, setSideTab],
  )
}

/** A refusal's own words, or a plain one. */
export const sayError = (e: unknown, fallback = 'That did not save. Try again.') => toast(isTemplateError(e) ? e.message : fallback)

/** A message with Undo for ten seconds (legal-template.r.undo-messages-stay-ten-seconds). */
export const undoToast = (words: string, undo: () => Promise<void>) =>
  toast(words, { duration: REVIEW_UNDO_MS, action: { label: 'Undo', onClick: () => void undo().catch((e) => sayError(e)) } })

/** The text range of `quote` inside a paragraph element, nearest its place; null when the words are gone. */
export function rangeIn(el: Element, quote: string, near?: number): Range | null {
  if (!quote) return null
  const nodes: [Text, number][] = []
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  let text = ''
  while (walk.nextNode()) {
    const n = walk.currentNode as Text
    nodes.push([n, text.length])
    text += n.data
  }
  let at = text.indexOf(quote)
  if (at < 0) return null
  if (near != null) {
    for (let i = at; i >= 0; i = text.indexOf(quote, i + 1)) if (Math.abs(i - near) < Math.abs(at - near)) at = i
  }
  const loc = (i: number): [Text, number] => {
    for (let k = nodes.length - 1; k >= 0; k--) if (nodes[k]![1] <= i) return [nodes[k]![0], i - nodes[k]![1]]
    return [nodes[0]![0], 0]
  }
  const [sn, so] = loc(at)
  const [en, eo] = loc(at + quote.length)
  const r = new Range()
  r.setStart(sn, Math.min(so, sn.length))
  r.setEnd(en, Math.min(eo, en.length))
  return r
}

/** The paragraph element of a block in the wording. */
export const blockEl = (sheet: HTMLElement | null, blockId: string) => sheet?.querySelector(`[data-block-id="${CSS.escape(blockId)}"]`) ?? null

type HighlightsApi = { set: (name: string, h: unknown) => void; delete: (name: string) => void }
const highlights = (): HighlightsApi | null => {
  const css = (globalThis as { CSS?: { highlights?: HighlightsApi } }).CSS
  return css?.highlights && typeof (globalThis as { Highlight?: unknown }).Highlight === 'function' ? css.highlights : null
}
/** Lights ranges under a highlight name, or clears it (none given). */
export function light(name: string, ranges: Range[]) {
  const h = highlights()
  if (!h) return
  if (!ranges.length) {
    h.delete(name)
    return
  }
  const Ctor = (globalThis as unknown as { Highlight: new (...r: Range[]) => unknown }).Highlight
  h.set(name, new Ctor(...ranges))
}

/** Short "12 Nov" or "14:05" today, for a comment's time. */
export function whenShort(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', ...(d.getFullYear() !== now.getFullYear() ? { year: 'numeric' } : {}) })
}
export const whenFull = (iso: string) => new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
