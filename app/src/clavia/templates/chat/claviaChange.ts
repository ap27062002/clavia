// LB-1983 — Clavia's change lands in the template beside the chat
// (legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change): when a reply ends in a chat
// that has a template beside it, the template's page reads its wording again at once (not on its 20 s timer), comes
// back to the latest draft if an older version was on show, and lights the paragraphs whose words changed, the first
// one scrolled into view, the way the prototype lights a change made from the chat (template-chat.js `TPL.flash`).
//
// The chat (TemplateServerThread) and the page beside it (WordingEditor) are apart in the tree, so they meet here:
// the chat says a reply ended for a template key; the page that shows that key reads again and lights.
import { create } from 'zustand'
import { textOf, type TemplateBlock } from '@/clavia/data/templates'

/** How long a changed paragraph stays lit: the prototype's tplFlash runs 1.6 s. */
export const LIT_FOR_MS = 2_000

interface ClaviaChange {
  /** By template key: how many of Clavia's replies have started in a chat with that template beside it. */
  started: Record<string, number>
  /** By template key: how many of Clavia's replies have ended in a chat with that template beside it. */
  ended: Record<string, number>
  /** By template id (the page's): the paragraphs Clavia's last change touched, lit for LIT_FOR_MS. `n` re-lights the same ones. */
  lit: Record<string, { ids: readonly string[]; n: number }>
}

export const useClaviaChange = create<ClaviaChange>(() => ({ started: {}, ended: {}, lit: {} }))

/** A reply of Clavia's started in a chat with this template beside it: the page notes the wording before it, so a
 * read of its own while the reply runs (the 20 s timer, focus) does not hide what the reply changed. */
export function claviaReplyStarted(templateKey: string) {
  if (!templateKey) return
  useClaviaChange.setState((s) => ({ started: { ...s.started, [templateKey]: (s.started[templateKey] ?? 0) + 1 } }))
}

/** A reply of Clavia's ended in a chat with this template beside it. */
export function claviaReplyEnded(templateKey: string) {
  if (!templateKey) return
  useClaviaChange.setState((s) => ({ ended: { ...s.ended, [templateKey]: (s.ended[templateKey] ?? 0) + 1 } }))
}

const timers = new Map<string, ReturnType<typeof setTimeout>>()

/** Lights these paragraphs of the template's page, then lets them go. */
export function lightChanged(templateId: string, ids: readonly string[]) {
  if (!ids.length) return
  const n = (useClaviaChange.getState().lit[templateId]?.n ?? 0) + 1
  useClaviaChange.setState((s) => ({ lit: { ...s.lit, [templateId]: { ids, n } } }))
  clearTimeout(timers.get(templateId))
  timers.set(
    templateId,
    setTimeout(() => {
      timers.delete(templateId)
      useClaviaChange.setState((s) => {
        const { [templateId]: _gone, ...rest } = s.lit
        return { lit: rest }
      })
    }, LIT_FOR_MS),
  )
}

/**
 * The paragraphs whose words changed between two reads of the wording, in page order: a paragraph whose words are
 * new or differ, or that now reads as a heading where it was a paragraph (or the other way). A paragraph that went
 * leaves nothing to light. Paragraphs are matched by their id; one with no id is matched by its place.
 */
export function changedBlocks(before: readonly TemplateBlock[], after: readonly TemplateBlock[]): string[] {
  const was = new Map<string, TemplateBlock>()
  before.forEach((b, i) => was.set(b.id ?? `i${i}`, b))
  const out: string[] = []
  after.forEach((b, i) => {
    const id = b.id ?? `i${i}`
    const old = was.get(id)
    if (!old || textOf(old) !== textOf(b) || 'h' in old !== 'h' in b) out.push(id)
  })
  return out
}
