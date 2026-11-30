// Deleting a prompt (chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete): a card
// of its own naming the prompt, worded for the person's own prompt (gone for good) or a house or
// shared one (gone for them only). Cancel has the focus, and NO key confirms: Escape cancels and
// Return does nothing, even on a focused Delete; a click on the backdrop cancels. Only a click on
// Delete deletes, and a toast confirms it.
import { useRef, useState } from 'react'
import { toast } from 'sonner'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { failureMessage } from '@/data/callable'
import { deleteWording, promptEvent, usePromptWrites, type Prompt } from '@/data/prompts'

export default function DeletePromptCard({ prompt, onClose }: { prompt: Prompt; onClose: () => void }) {
  const writes = usePromptWrites()
  const words = deleteWording(prompt)
  const [busy, setBusy] = useState(false)
  const fired = useRef(false)

  const take = async () => {
    if (fired.current) return
    fired.current = true
    setBusy(true)
    try {
      const removed = await writes.remove(prompt.id)
      promptEvent('prompt_deleted', { removed })
      toast(removed === 'hidden' ? `Removed “${prompt.name}” from your prompts` : `Deleted “${prompt.name}”`)
    } catch (e) {
      toast.error(failureMessage(e, 'The prompt could not be deleted.'))
    } finally {
      // straight out: the dialog's own close waits while it is busy
      onClose()
    }
  }

  return (
    <ClaviaDialog label={words.title} className="pb-confirm prd-card" role="alertdialog" busy={busy} onClose={onClose}>
      {(close) => (
        <div
          // Return (and Space on a focused button) confirms nothing on this card
          onKeyDownCapture={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              e.stopPropagation()
            }
          }}
        >
          <h2 className="pb-dlg-t">{words.title}</h2>
          <p className="pb-confirm-lead">{words.lead}</p>
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" autoFocus disabled={busy} onClick={close}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--danger" type="button" disabled={busy} onClick={() => void take()}>
              {busy ? 'Deleting…' : words.action}
            </button>
          </footer>
        </div>
      )}
    </ClaviaDialog>
  )
}
