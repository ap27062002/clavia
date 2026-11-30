// Ask Clavia's clause cards, read from the conversation and drawn where the copilot left room.
//
// ── WHY THE PANE READS THE MESSAGES ITSELF ──
//
// The card is an interface message (./cardModel.ts): `interfaceDetails` naming a no-code page. The
// SDK copilot has no renderer for those. It keeps the message's row in the thread — an element
// `<div data-message-id="…">` with nothing in it, 0px tall — and draws nothing else, and it does
// not expose its messages to the app (`useCopilotStatus` and `useCopilotActions` carry no list).
// The data is on the platform side: the fetch-conversation automation, through
// `callables_call_automation`, hands the message back with `interfaceDetails.pageInputs` intact.
// So the pane reads the conversation with the same call the app already makes for a reopened
// chat (`useReadConversation`, ../../../data/copilotCase.ts) and picks out the cards.
//
// WHEN IT READS. On a chat it did not see start (a restored or a switched-to chat), at once; and
// each time a reply ends, when `isGenerating` falls. The card tool's message can be written a
// moment after the reply is reported done, so it reads once more 1.5 s later. A reply that is
// still running is not polled: the card only comes at the end of a turn.
//
// ── WHERE THE CARD GOES ──
//
// Into the message's own empty row, so it sits under the verdict it belongs to and scrolls with
// the thread. The row is the copilot's — its React owns it — so the card never writes to it: a
// slot of OUR own is appended to it and the card is portalled into the slot, the same pattern as
// the quill avatars in ../../../clavia/assistant/AskAboutRequest.tsx. A MutationObserver on the
// chat catches rows that mount late (history loading, a chat switch).
//
// THE FALLBACK. If the copilot ever stops leaving the row (an SDK that skips interface messages,
// or one that draws something of its own there), a card with no row after a short wait is listed
// after the thread, just above the composer, in a slot of ours placed beside the composer's dock.
// A card is never lost because the copilot changed shape.
//
// PROPOSALS. The edits `propose_doc_edits` passed in the Google sidebar (./proposalCards.ts) are
// cards too, but no message of the thread is theirs, so they go straight to that slot above the
// composer, with no wait (LB-1077, google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards).

import { type RefObject, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { useReadConversation } from '@/data/copilotCase'
import { useEventCallback } from '@/review/session/useEventCallback'

import { cardsIn, type ClauseCardModel, mergeCards } from './cardModel'
import ClauseCard from './ClauseCard'
import { isProposalCard, useProposalCards } from './proposalCards'

/** How long after a reply ends the conversation is read again, for a card that lands late. */
const LATE_READ_MS = 1500

/** How long a card waits for its row before it is listed above the composer instead. */
const PLACE_GRACE_MS = 2500

const SLOT_CLASS = 'word-ask-card-slot'
const FALLBACK_CLASS = 'word-ask-card-fallback'

export default function AskClauseCards({
  caseId,
  agentId,
  isGenerating,
  root,
  canWrite,
  cannotWriteWhy,
}: {
  /** The open conversation, once it has a real id. */
  caseId: string | undefined
  agentId: string
  isGenerating: boolean
  /** The element the copilot's chat is mounted in. */
  root: RefObject<HTMLElement | null>
  canWrite: boolean
  /** why Apply is off, in the host's words (LB-542 0B) */
  cannotWriteWhy?: string
}) {
  const fromChat = useConversationCards(caseId, agentId, isGenerating)
  const proposals = useProposalCards(caseId)
  const cards = useMemo(() => [...fromChat, ...proposals], [fromChat, proposals])
  const { slots, fallback } = useCardSlots(root, cards)

  return (
    <>
      {cards.map((card) => {
        const slot = slots.get(card.messageId)
        return slot
          ? createPortal(<ClauseCard canWrite={canWrite} cannotWriteWhy={cannotWriteWhy} card={card} />, slot, card.messageId)
          : null
      })}
      {fallback.slot && fallback.ids.length
        ? createPortal(
            <div className="flex flex-col gap-2">
              {cards
                .filter((card) => fallback.ids.includes(card.messageId))
                .map((card) => (
                  <ClauseCard canWrite={canWrite} cannotWriteWhy={cannotWriteWhy} card={card} key={card.messageId} />
                ))}
            </div>,
            fallback.slot,
            'fallback',
          )
        : null}
    </>
  )
}

/** The cards in the open conversation, read at the moments the header describes. */
function useConversationCards(caseId: string | undefined, agentId: string, isGenerating: boolean) {
  const read = useReadConversation(agentId)
  const [cards, setCards] = useState<ClauseCardModel[]>([])
  // which conversation a read was for, so a slow answer for the last chat is dropped
  const current = useRef(caseId)

  const load = useEventCallback(() => {
    if (!caseId) return
    void read(caseId)
      .then((got) => {
        if (!got || current.current !== caseId) return
        setCards((had) => mergeCards(had, cardsIn(got.messages)))
      })
      // a failed read leaves the cards as they were; the next reply reads again
      .catch(() => {})
  })

  useEffect(() => {
    current.current = caseId
    setCards([])
    load()
  }, [caseId, load])

  const wasGenerating = useRef(isGenerating)
  useEffect(() => {
    const ended = wasGenerating.current && !isGenerating
    wasGenerating.current = isGenerating
    if (!ended) return
    load()
    const late = window.setTimeout(load, LATE_READ_MS)
    return () => { window.clearTimeout(late) }
  }, [isGenerating, load])

  return cards
}

interface Fallback {
  slot?: HTMLElement
  ids: string[]
}

/** Each card's slot in its message row, and the slot above the composer for cards with no row. */
function useCardSlots(root: RefObject<HTMLElement | null>, cards: ClauseCardModel[]) {
  const [slots, setSlots] = useState<ReadonlyMap<string, HTMLElement>>(new Map())
  const [fallback, setFallback] = useState<Fallback>({ ids: [] })
  const ids = cards.map((card) => card.messageId).join('\n')

  useEffect(() => {
    const el = root.current
    const wanted = ids ? ids.split('\n') : []
    if (!el || !wanted.length) {
      setSlots((prev) => (prev.size ? new Map() : prev))
      setFallback((prev) => (prev.ids.length ? { ids: [] } : prev))
      return
    }
    // when each card was first seen without its row
    const missingSince = new Map<string, number>()

    const scan = () => {
      const found = new Map<string, HTMLElement>()
      const missing: string[] = []
      for (const id of wanted) {
        const row = el.querySelector<HTMLElement>(`[data-message-id="${CSS.escape(id)}"]`)
        if (!row) {
          missing.push(id)
          continue
        }
        missingSince.delete(id)
        let slot = row.querySelector<HTMLElement>(`:scope > .${SLOT_CLASS}`)
        if (!slot) {
          slot = document.createElement('div')
          slot.className = SLOT_CLASS
          row.appendChild(slot)
        }
        found.set(id, slot)
      }
      setSlots((prev) =>
        prev.size === found.size && [...found].every(([id, slot]) => prev.get(id) === slot) ? prev : found,
      )

      const now = Date.now()
      missing.forEach((id) => {
        // a proposal never gets a row: it is placed at once
        if (!missingSince.has(id)) missingSince.set(id, isProposalCard(id) ? 0 : now)
      })
      const lost = missing.filter((id) => now - (missingSince.get(id) ?? now) >= PLACE_GRACE_MS)
      const slot = lost.length ? fallbackSlot(el) : undefined
      setFallback((prev) =>
        prev.slot === slot && prev.ids.join('\n') === lost.join('\n') ? prev : { slot, ids: lost },
      )
    }

    scan()
    const watch = new MutationObserver(scan)
    watch.observe(el, { childList: true, subtree: true })
    // the grace runs out with no mutation to wake the scan, so look once more after it
    const graceCheck = window.setTimeout(scan, PLACE_GRACE_MS + 50)
    return () => {
      watch.disconnect()
      window.clearTimeout(graceCheck)
    }
  }, [root, ids])

  return { slots, fallback }
}

/**
 * Our slot just above the composer: placed before the composer's dock, the ancestor of the
 * composer's editor that sits beside the thread. Made once and reused; nothing when the composer
 * cannot be found, and then the card waits for the next change to the chat.
 */
function fallbackSlot(root: HTMLElement): HTMLElement | undefined {
  const existing = root.querySelector<HTMLElement>(`.${FALLBACK_CLASS}`)
  if (existing) return existing
  const editor = root.querySelector<HTMLElement>('textarea, [contenteditable="true"]')
  let dock: HTMLElement | null = editor
  while (dock?.parentElement && dock.parentElement !== root) {
    const parent: HTMLElement = dock.parentElement
    const threadBeside = [...parent.querySelectorAll('[data-message-id]')].some((row) => !dock?.contains(row))
    if (threadBeside) break
    dock = parent
  }
  if (!dock?.parentElement) return undefined
  const slot = document.createElement('div')
  slot.className = FALLBACK_CLASS
  dock.parentElement.insertBefore(slot, dock)
  return slot
}
