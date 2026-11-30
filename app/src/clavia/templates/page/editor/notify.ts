// Area C — the messages the editor and the Fields tab show.
import { toast } from 'sonner'
import { undoFieldChange, type FieldUndo } from '@/clavia/templates/api/editor'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { UNDO_FOR_MS } from '@/clavia/templates/page/editor/editorUi'

/** A refusal in the book's words, or the plain "not saved" (legal-template.update.r.a-save-and-its-suggestion-marks-land-together). */
export function say(e: unknown): void {
  const words = isTemplateError(e) ? e.message : 'That change was not saved. Try again.'
  // a refusal that can be tried again on its own (a field made but not placed in the wording, LB-1550)
  const retry = (e as { retry?: () => Promise<unknown> } | null)?.retry
  if (typeof retry === 'function') toast(words, { action: { label: 'Retry', onClick: () => void retry().catch(say) } })
  else toast(words)
}

/** "Field deleted" and the like, with Undo for 10 seconds. */
export function undoToast(message: string, templateId: string, undo: FieldUndo) {
  toast(message, { duration: UNDO_FOR_MS, action: { label: 'Undo', onClick: () => void undoFieldChange(templateId, undo).catch(say) } })
}
