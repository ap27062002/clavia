// Area C — the messages the editor and the Fields tab show.
import { toast } from 'sonner'
import { undoFieldChange, type FieldUndo } from '@/clavia/templates/api/editor'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { UNDO_FOR_MS } from '@/clavia/templates/page/editor/editorUi'

/** A refusal in the book's words, or the plain "not saved" (legal-template.update.r.a-save-and-its-suggestion-marks-land-together). */
export const say = (e: unknown) => void toast(isTemplateError(e) ? e.message : 'That change was not saved. Try again.')

/** "Field deleted" and the like, with Undo for 10 seconds. */
export function undoToast(message: string, templateId: string, undo: FieldUndo) {
  toast(message, { duration: UNDO_FOR_MS, action: { label: 'Undo', onClick: () => void undoFieldChange(templateId, undo).catch(say) } })
}
