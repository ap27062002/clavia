// Area A — the Delete dialog before a template is removed with Undo (feat.templates-library.scope.delete,
// legal-template.delete.r.asks-first, legal-template.r.a-dialog-while-its-call-runs).
// Opened from the row ⋯ and from Name ▾ (statusActions.askDelete); `DeleteDialogHost` draws it wherever Templates is.
import { useEffect, useRef, useState } from 'react'
import { useTemplateStore } from '@/clavia/data/templateStore'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import Ring from '@/clavia/shared/Ring'
import { deleteTemplate } from '@/clavia/templates/api/list'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { afterDelete, closeDeleteAsk, nameOf, useDeleteAsk } from '@/clavia/templates/list/statusActions'

export default function DeleteDialog({ templateId, onClose, onDeleted }: { templateId: string; onClose: () => void; onDeleted?: () => void }) {
  const t = useTemplateStore((s) => s.templates.find((x) => x.id === templateId))
  // the name as it was when the dialog opened, so the title does not change under the person
  const [name] = useState(() => (t ? nameOf(t) : 'this template'))
  const [busy, setBusy] = useState(false)
  const [refused, setRefused] = useState<string | null>(null)
  const sent = useRef(false)
  // focus goes back to the control that opened it (legal-template.r.the-keys-follow-the-intake-list)
  const [opener] = useState(() => document.activeElement as HTMLElement | null)
  useEffect(() => () => void (opener?.isConnected && opener.focus()), [opener])

  const run = async (close: () => void) => {
    if (sent.current || !t) return
    sent.current = true
    setBusy(true)
    setRefused(null)
    try {
      await deleteTemplate(templateId)
      setBusy(false)
      close()
      onDeleted?.()
      afterDelete(t)
    } catch (e) {
      // refused: the dialog stays open with its message (legal-template.r.a-dialog-while-its-call-runs)
      sent.current = false
      setBusy(false)
      setRefused(isTemplateError(e) ? e.message : 'That did not go through. Try again.')
    }
  }

  return (
    <ClaviaDialog label={`Delete “${name}”?`} className="pb-confirm" role="alertdialog" onClose={onClose} busy={busy}>
      {(close) => (
        <>
          <h2 className="pb-dlg-t">Delete “{name}”?</h2>
          <p className="pb-confirm-lead">It is removed from Templates for everyone. Documents already drafted from it are not changed.</p>
          {refused && (
            <p className="pb-confirm-lead" role="alert" style={{ color: 'var(--danger, #B4472F)' }}>
              {refused}
            </p>
          )}
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" onClick={close} disabled={busy}>
              Cancel
            </button>
            {/* Enter presses the main button (legal-template.r.the-keys-follow-the-intake-list); Escape cancels */}
            <button className="pb-btn pb-btn--danger" type="button" autoFocus disabled={busy || !t} aria-busy={busy} onClick={() => void run(close)}>
              {busy && <Ring label="Deleting…" />}
              Delete
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}

/** Draws the Delete dialog asked for by `askDelete`, from the list or from the template page. */
export function DeleteDialogHost() {
  const ask = useDeleteAsk()
  if (!ask.t) return null
  return <DeleteDialog key={ask.t.id} templateId={ask.t.id} onClose={closeDeleteAsk} onDeleted={ask.after} />
}
