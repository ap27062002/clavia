// Message [Requester], as the prototype draws it (modules-work.js, `messageRequester` through
// `noteDlg`): the title, a close cross, one line saying where it goes, the box, Cancel and Send.
//
// The words it may not copy from the reference are the ones that would be false. "Goes to Priya
// in Outlook" is true only on a request joined to a channel thread, where Add Note hands the
// reply to Send Reply To Channel (LB-953). On any other request nothing leaves the app, so the
// line says where the message is read instead.
//
// Two things the reference does not have stay, because the book asks for them before the press:
// who else is in the channel, with a confirm when anybody there is outside the request
// (legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room), and a
// question moving the status (the hint under the box, shown only when it applies).
import { useEffect, useRef, type ReactNode } from 'react'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { isImeKey } from '@/lib/ime'

const X = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export default function MessageRequesterDialog({
  first,
  lead,
  value,
  onChange,
  hint,
  room,
  action,
  busy,
  canSend,
  onSend,
  onClose,
}: {
  /** the asker's first name */
  first: string
  /** where the message goes: "Goes to Priya in Gmail", or where it is read when nothing is sent */
  lead: string
  value: string
  onChange: (text: string) => void
  /** what the press does to the status, only when it does something */
  hint: string | null
  /** who is in the channel, and the confirm's words once asked */
  room: ReactNode
  /** Send, or Yes, send it after the room's confirm was asked */
  action: string
  busy: boolean
  canSend: boolean
  onSend: () => void
  onClose: () => void
}) {
  const box = useRef<HTMLTextAreaElement>(null)
  useEffect(() => box.current?.focus(), [])
  return (
    <ClaviaDialog label={`Message ${first}`} className="mx-rqf mx-upn" dimClassName="mx-rqf-dim" busy={busy} onClose={onClose}>
      {(close) => (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t">Message {first}</h2>
            <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" disabled={busy} onClick={close}>
              {X}
            </button>
          </header>
          <div className="mx-rqf-body">
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">{lead}</span>
              <textarea
                ref={box}
                className="mx-rqf-in mx-rqf-ta"
                rows={3}
                aria-label={`Message to ${first}`}
                placeholder={`Ask ${first} what you need to move this on`}
                value={value}
                readOnly={busy}
                aria-busy={busy}
                onChange={(e) => onChange(e.target.value)}
                // Enter sends, Shift+Enter is a new line: the composer's own shortcut, so one
                // page does not hold two.
                onKeyDown={(e) => {
                  if (isImeKey(e)) return
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    if (canSend) onSend()
                  }
                }}
              />
            </label>
            {hint && <p className="rqp-empty">{hint}</p>}
            {room}
          </div>
          <footer className="mx-rqf-foot">
            <button className="pb-btn" type="button" disabled={busy} onClick={close}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--primary" type="button" disabled={!canSend} onClick={onSend}>
              {busy ? 'Sending…' : action}
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
