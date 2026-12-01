// Deleting a prompt (chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete): a card
// of its own naming the prompt, worded and drawn as the chat input prototype's (.dc): for the
// person's own prompt (gone for good) or a house or shared one (gone from their shelf only). Cancel has the focus, and NO key confirms: Escape cancels and
// Return does nothing, even on a focused Delete; a click on the backdrop cancels. Only a click on
// Delete deletes, and a toast confirms it.
import { useRef, useState, type RefObject } from 'react'
import { toast } from 'sonner'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { useFocusTrap } from '@/clavia/shared/useFocusTrap'
import { failureMessage } from '@/data/callable'
import { deleteWording, promptEvent, usePromptWrites, type Prompt } from '@/data/prompts'

export default function DeletePromptCard({ prompt, returnTo, onClose }: { prompt: Prompt; returnTo?: RefObject<HTMLElement | null>; onClose: () => void }) {
  const writes = usePromptWrites()
  const words = deleteWording(prompt)
  const [busy, setBusy] = useState(false)
  const fired = useRef(false)
  const card = useRef<HTMLDivElement>(null)
  const del = useRef<HTMLButtonElement>(null)
  // Tab goes between Cancel and Delete only, and the focus goes back to the row's delete (LB-1331, LB-1640)
  useFocusTrap(card)

  const take = async () => {
    if (fired.current) return
    fired.current = true
    setBusy(true)
    try {
      const removed = await writes.remove(prompt.id)
      promptEvent('prompt_deleted', { removed })
      toast(words.done)
      // the row and its delete go with the prompt: the focus goes to returnTo, not the page body
      returnTo?.current?.focus({ preventScroll: true })
    } catch (e) {
      toast.error(failureMessage(e, 'The prompt could not be deleted.'))
    } finally {
      // straight out: the dialog's own close waits while it is busy
      onClose()
    }
  }

  return (
    <ClaviaDialog label={words.title} className="prd-card" dimClassName="prw-dim" role="alertdialog" busy={busy} onClose={onClose}>
      {(close) => (
        <div
          ref={card}
          // Return does nothing anywhere on this card, and Space presses nothing on Delete; Space on
          // Cancel still presses it (feat.chat-composer.scope.delete-takes-no-key)
          onKeyDownCapture={(e) => {
            if (e.key === 'Enter' || (e.key === ' ' && e.target === del.current)) {
              e.preventDefault()
              e.stopPropagation()
            }
          }}
        >
          <b className="prd-t">{words.title}</b>
          <p className="prd-p">{words.lead}</p>
          <div className="prd-r">
            <button className="prw-cbtn" type="button" autoFocus disabled={busy} onClick={close}>
              Cancel
            </button>
            <button ref={del} className="prw-cbtn red" type="button" disabled={busy} onClick={() => void take()}>
              {words.action}
            </button>
          </div>
        </div>
      )}
    </ClaviaDialog>
  )
}
