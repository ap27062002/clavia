// Asking before something that cannot simply be taken back, in the reference's own dress
// (playbooks.js pbConfirm): a serif title, one sentence on what will happen, and a button that
// says exactly what it does. Cancel has the focus, so Enter is "no"; Escape or a click outside
// is "no" too.
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'

export default function ClaviaConfirm({
  title,
  lead,
  action,
  onConfirm,
  onClose,
}: {
  title: string
  lead: string
  /** the button's words, e.g. "Delete" */
  action: string
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <ClaviaDialog label={title} className="pb-confirm" role="alertdialog" onClose={onClose}>
      {(close) => (
        <>
          <h2 className="pb-dlg-t">{title}</h2>
          <p className="pb-confirm-lead">{lead}</p>
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" autoFocus onClick={close}>
              Cancel
            </button>
            <button
              className="pb-btn pb-btn--danger"
              type="button"
              onClick={() => {
                close()
                onConfirm()
              }}
            >
              {action}
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
