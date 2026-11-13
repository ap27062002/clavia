// The Word sync paused popup (LB-561, legal-document.reconnect-editor): what happened, what to do,
// and Check again. Nothing here renews a connection; ./wordPause holds the words and the rules.
import { useState } from 'react'
import { toast } from 'sonner'
import type { IntakeDocument } from '@/clavia/data/intake'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { ENTITY, failureMessage, useOpenInWord, useRefresh } from '@/data'
import { checkWordAgain, wordPauseWords } from './wordPause'

export default function WordPausedDialog({
  docs,
  legalAdmin,
  onClose,
}: {
  /** the request's documents; Check again catches up the paused ones */
  docs: readonly IntakeDocument[]
  legalAdmin: boolean
  onClose: () => void
}) {
  const { reconnectWord } = useOpenInWord()
  const refresh = useRefresh()
  const [busy, setBusy] = useState(false)
  const [still, setStill] = useState('')
  const words = wordPauseWords(legalAdmin)

  const check = async () => {
    if (busy) return
    setBusy(true)
    setStill('')
    const result = await checkWordAgain(docs, reconnectWord, (failure) => failureMessage(failure, 'no answer'))
    setBusy(false)
    // the rows say again which sessions are paused, and the comments Word sent back
    refresh(ENTITY.legalDocument)
    refresh(ENTITY.legalComment)
    if (!result.ok) return setStill(words.still(result.why))
    toast.success(words.done)
    onClose()
  }

  return (
    <ClaviaDialog label={words.title} className="pb-confirm" role="alertdialog" busy={busy} backdrop={false} onClose={onClose}>
      {(close) => (
        <>
          <h2 className="pb-dlg-t">{words.title}</h2>
          <p className="pb-confirm-lead">{words.lead}</p>
          <ol className="pb-confirm-lead rqp-word-paused-steps">
            {words.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {still && (
            <p className="pb-confirm-lead" role="alert">
              {still}
            </p>
          )}
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" disabled={busy} onClick={close}>
              Close
            </button>
            <button className="pb-btn pb-btn--primary" type="button" autoFocus disabled={busy} onClick={() => void check()}>
              {busy ? words.checking : words.check}
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
