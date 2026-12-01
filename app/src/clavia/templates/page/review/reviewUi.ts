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

/** One character of a paragraph read as it is stored: a place in a text node, or a placeholder chip it is part of. */
type Spot = { node: Text; at: number } | { chip: Element }

/**
 * A paragraph read the way the editor saves a quote (chips.ts read()): a placeholder chip counts as its `{{key}}`,
 * not the name it shows; struck words of a tracked change (`.mx-tc-del`) are not its words. Each character keeps
 * where it sits on the page, so a range found in these words can be lit on screen, chip and all.
 */
function storedSpots(el: Node, out: { text: string; spots: Spot[] }) {
  for (const n of el.childNodes) {
    if (n.nodeType === 3) {
      const t = n as Text
      for (let i = 0; i < t.data.length; i++) out.spots.push({ node: t, at: i })
      out.text += t.data
      continue
    }
    const h = n as HTMLElement
    if (h.classList?.contains('mx-chip')) {
      const k = `{{${h.dataset.key}}}`
      for (let i = 0; i < k.length; i++) out.spots.push({ chip: h })
      out.text += k
    } else if (!h.classList?.contains('mx-tc-del')) storedSpots(n, out)
  }
}

/**
 * The text range of `quote` inside a paragraph element, nearest its place; null when the words are gone.
 * `quote` and `near` are in the stored words (a placeholder as `{{key}}`, spaces squashed as a saved quote is), so
 * the paragraph is read the same way and the range is mapped back to the page: a chip in the quote is lit whole.
 */
export function rangeIn(el: Element, quote: string, near?: number): Range | null {
  const want = quote.replace(/\s+/g, ' ').trim()
  if (!want) return null
  const raw = { text: '', spots: [] as Spot[] }
  storedSpots(el, raw)
  // squash every run of spaces to one, as the saved quote was; `sq[i]` is where raw character i lands
  let text = ''
  const spots: Spot[] = []
  const sq: number[] = []
  for (let i = 0; i < raw.text.length; i++) {
    sq.push(text.length)
    const ch = raw.text[i]!
    if (/\s/.test(ch)) {
      if (i > 0 && /\s/.test(raw.text[i - 1]!)) continue
      text += ' '
    } else text += ch
    spots.push(raw.spots[i]!)
  }
  sq.push(text.length)
  let at = text.indexOf(want)
  if (at < 0) return null
  if (near != null) {
    const to = sq[Math.max(0, Math.min(near, sq.length - 1))]!
    for (let i = at; i >= 0; i = text.indexOf(want, i + 1)) if (Math.abs(i - to) < Math.abs(at - to)) at = i
  }
  const first = spots[at]!
  const last = spots[at + want.length - 1]!
  const r = new Range()
  if ('chip' in first) r.setStartBefore(first.chip)
  else r.setStart(first.node, first.at)
  if ('chip' in last) r.setEndAfter(last.chip)
  else r.setEnd(last.node, last.at + 1)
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
