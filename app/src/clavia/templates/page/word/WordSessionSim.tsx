// Area E — a stand-in for Word while there is no SharePoint behind Templates. It shows the template's Word file as
// text (one paragraph a line, a heading starting "# "), lets the tester change it as someone in Word would, and
// sends it back through reclaimIntoTheDraft as the editor connector would: "Sync" while the session goes on
// (legal-template.open-in-editor.r.the-page-follows-word), "Close Word session" as the idle timer would
// (legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft).
// PM: this dialog goes when the real Word session lands; it is not a product screen.
import { useState } from 'react'
import { toast } from 'sonner'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import type { Template } from '@/clavia/data/templates'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { NO_LONGER_MAY_CHANGE, reclaimIntoTheDraft, refusalWords, wordParasOf } from '@/clavia/templates/api/word'
import { parasToText, textToParas } from '@/clavia/templates/page/word/wordLines'

export default function WordSessionSim({ t, onClose }: { t: Template; onClose: () => void }) {
  const [text, setText] = useState(() => parasToText(wordParasOf(t)))
  const [busy, setBusy] = useState(false)

  const send = async (close: () => void, keepOpen: boolean) => {
    setBusy(true)
    try {
      const me = useTemplateStore.getState().me
      const r = await reclaimIntoTheDraft(t.id, { paras: textToParas(text), editedBy: me }, { keepOpen })
      // taken off the list or made a Commenter while in Word: nothing came back (legal-template.share.r.a-removed-editors-work-in-progress)
      if (r.refused.includes(me)) return void toast(`${NO_LONGER_MAY_CHANGE} Nothing you changed in Word came into the draft.`)
      const fields = r.newFields.length ? ` New fields: ${r.newFields.join(', ')}.` : ''
      toast(keepOpen ? `Word changes are in the draft.${fields}` : `The Word session closed; its changes are in the draft.${fields}`)
    } catch (e) {
      toast(refusalWords(e))
    } finally {
      setBusy(false)
      close()
    }
  }

  return (
    <ClaviaDialog label="Word session (simulated)" className="rn-dlg mx-wsim" busy={busy} onClose={onClose}>
      {(close) => (
        <>
          <header className="rn-dlg-head">
            <h2 className="pb-dlg-t">Word session (simulated)</h2>
            <CloseX onClick={close} />
          </header>
          <p className="mx-wsim-hint">The Word file, one paragraph a line. Type a name in brackets to make a field.</p>
          <textarea className="rn-dlg-input mx-wsim-in" aria-label="The Word file" value={text} onChange={(e) => setText(e.target.value)} rows={12} />
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" disabled={busy} onClick={() => void send(close, true)}>
              Sync
            </button>
            <button className="pb-btn pb-btn--primary" type="button" disabled={busy} onClick={() => void send(close, false)}>
              Close Word session
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
