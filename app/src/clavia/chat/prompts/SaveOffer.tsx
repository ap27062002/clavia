// "Keep this as a prompt" (chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-
// and-once): nothing beside Send and nothing while the person types. After a send, a small grey
// offer with a dismiss fades in under the person's own message — once per session, on the first
// message of at least 22 characters and 4 words that the server says to offer (not already in the
// library, never accepted, not dismissed in the last three weeks). Accepting opens the create
// window with the message in it; accepting or dismissing is told to the server, which keeps it.
//
// The offer is drawn under the message, wherever the chat draws it: the copilot's own message list
// (`[data-message-type="user"]`) or ours (`.msg-user`). It waits for that message to appear, and
// puts itself back if the list redraws over it, while the reply goes on drawing untouched. The offer
// counts as shown (once per session, and its event) only once it is drawn there; one whose box went
// away first is handed to the next box (offerHandoff.ts).
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { failureMessage } from '@/data/callable'
import { offerEligible, promptEvent, useOfferCalls } from '@/data/prompts'
import { PIcon } from './icons'
import { handOffer, takeOffers } from './offerHandoff'
import { findSentMessage } from './sentMessage'
import PromptEditor from './PromptEditor'
import { usePromptAccess } from './usePromptAccess'
import './prompts.css'

const SESSION_KEY = 'lb-prompt-offer-shown'

// once per session: this page's life, and the browser tab's session where storage answers
let shownThisSession = false
const alreadyShown = () => {
  if (shownThisSession) return true
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}
const markShown = () => {
  shownThisSession = true
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // a blocked storage still keeps it for this page
  }
}

/**
 * The offer for one Composer. `sent(text)` is called with the words of each message the box sends;
 * `node` is drawn anywhere in the Composer (it portals itself under the message).
 */
export function useSaveOffer(): { sent: (text: string) => void; node: ReactNode } {
  const { allowed } = usePromptAccess()
  const calls = useOfferCalls()
  const [offer, setOffer] = useState<string | null>(null)
  const [creating, setCreating] = useState<string | null>(null)
  const asking = useRef(false)
  // this box is on screen; the offer it holds that is not drawn yet
  const live = useRef(false)
  const unplaced = useRef<string | null>(null)
  const hold = useCallback((text: string) => {
    if (alreadyShown()) return
    unplaced.current = text
    setOffer(text)
  }, [])
  useEffect(() => {
    live.current = true
    const stop = takeOffers(hold)
    return () => {
      live.current = false
      stop()
      // the box goes before its offer was drawn: the next box draws it
      if (unplaced.current !== null) handOffer(unplaced.current)
      unplaced.current = null
    }
  }, [hold])
  // drawn under the message: only now is it shown, once per session
  const placed = useCallback(() => {
    if (unplaced.current === null) return
    unplaced.current = null
    if (alreadyShown()) return setOffer(null)
    markShown()
    promptEvent('prompt_offer_shown')
  }, [])

  const sent = useCallback(
    (text: string) => {
      if (!allowed || asking.current || unplaced.current !== null || alreadyShown() || !offerEligible(text)) return
      asking.current = true
      calls
        .check(text.trim())
        .then((show) => {
          if (!show || alreadyShown()) return
          // an answer for a box already gone is the next box's to draw
          if (live.current) hold(text.trim())
          else handOffer(text.trim())
        })
        // a check that fails shows nothing: the offer is only ever an offer, and an error toast for
        // something the person never asked for would be noise
        .catch((e) => console.warn('[prompt offer] check failed', e))
        .finally(() => {
          asking.current = false
        })
    },
    [allowed, calls, hold],
  )

  const accept = (text: string) => {
    unplaced.current = null
    setOffer(null)
    setCreating(text)
    promptEvent('prompt_offer_accepted')
    calls.answer('accept').catch((e) => toast.error(failureMessage(e, 'The offer could not be saved as taken.')))
  }
  const dismiss = () => {
    unplaced.current = null
    setOffer(null)
    promptEvent('prompt_offer_dismissed')
    calls.answer('dismiss').catch((e) => toast.error(failureMessage(e, 'The offer could not be dismissed.')))
  }

  const node = (
    <>
      {offer && <OfferUnderMessage text={offer} onPlaced={placed} onAccept={() => accept(offer)} onDismiss={dismiss} />}
      {creating !== null && <PromptEditor startBody={creating} onClose={() => setCreating(null)} />}
    </>
  )
  return { sent, node }
}

function OfferUnderMessage({
  text,
  onPlaced,
  onAccept,
  onDismiss,
}: {
  text: string
  onPlaced: () => void
  onAccept: () => void
  onDismiss: () => void
}) {
  const [host, setHost] = useState<HTMLElement | null>(null)
  useEffect(() => {
    const box = document.createElement('div')
    box.className = 'pro-host'
    let frame = 0
    const place = () => {
      frame = 0
      const msg = findSentMessage(document, text)
      if (!msg) return
      if (box.previousElementSibling !== msg || !box.isConnected) {
        msg.after(box)
        setHost(box)
        onPlaced()
      }
    }
    place()
    // the message may not be drawn yet, and a list that redraws can take the offer with it
    const watch = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(place)
    })
    watch.observe(document.body, { childList: true, subtree: true })
    return () => {
      watch.disconnect()
      if (frame) cancelAnimationFrame(frame)
      box.remove()
    }
  }, [text, onPlaced])
  if (!host) return null
  return createPortal(
    <div className="pro" role="note">
      <button type="button" className="pro-keep" onClick={onAccept}>
        <PIcon k="doc" />
        Keep this as a prompt
      </button>
      <button type="button" className="pro-x" aria-label="Dismiss" title="Dismiss" onClick={onDismiss}>
        <PIcon k="x" />
      </button>
    </div>,
    host,
  )
}
