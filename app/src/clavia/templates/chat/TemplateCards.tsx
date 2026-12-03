// LB-2019 — the template card under the reply that made it (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside,
// screen.bot-turn.artifact-card): the template's mark, its name, "Template · Draft" and Open, one card per template
// made. Pressing it opens that template beside the chat (canvas.open-template), also after the panel was closed.
//
// WHERE IT GOES. `Legal Template | Card` posts each template card as its own chat message with a `legal_template`
// canvas the copilot has no renderer for: it keeps the message's row in the thread, an empty `[data-message-id]`
// element, and draws nothing (the same as Ask Clavia's clause cards, ask/clauseCard/AskClauseCards.tsx). So the card
// is portalled into a slot of OUR own appended to that row, and scrolls with the thread; the copilot's own nodes are
// never changed. A card whose row has not shown after a short wait is listed above the box instead
// (`lost`), so a card is never lost because the copilot changed shape.
import { useEffect, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { TEMPLATE_MARK } from '@/clavia/templates/chat/marks'
import { MADE_CARD_SUB, type MadeCard } from '@/clavia/templates/chat/serverCards'

/** How long a card waits for its row before it is listed above the box instead. */
export const PLACE_GRACE_MS = 2500
const SLOT = 'tc-made-slot'

/** One template card: the prototype's artifact card (proto:src/artifacts.js artifactCard), with the book's words. */
export function MadeCardButton({ card, onOpen }: { card: MadeCard; onOpen: (templateKey: string) => void }) {
  const name = card.title || 'New template'
  return (
    <button className="artifact tc-made-card" type="button" data-template-key={card.templateKey} aria-label={`Open ${name}`} onClick={() => onOpen(card.templateKey)}>
      <span className="artifact-ico">{TEMPLATE_MARK}</span>
      <span className="artifact-text">
        <span className="artifact-name">{name}</span>
        <span className="artifact-sub">{MADE_CARD_SUB}</span>
      </span>
      <span className="artifact-open">Open</span>
    </button>
  )
}

/** Each card's slot in its own message row, and the cards with no row after the wait (`grace`, 0 for at once). */
export function useRowSlots(root: RefObject<HTMLElement | null>, ids: readonly string[], grace: number = PLACE_GRACE_MS) {
  const [slots, setSlots] = useState<ReadonlyMap<string, HTMLElement>>(new Map())
  const [lost, setLost] = useState<readonly string[]>([])
  const key = ids.join('\n')
  useEffect(() => {
    const el = root.current
    const wanted = key ? key.split('\n') : []
    if (!el || !wanted.length) {
      setSlots((prev) => (prev.size ? new Map() : prev))
      setLost((prev) => (prev.length ? [] : prev))
      return
    }
    const since = new Map<string, number>()
    const scan = () => {
      const found = new Map<string, HTMLElement>()
      const missing: string[] = []
      for (const id of wanted) {
        const row = el.querySelector<HTMLElement>(`[data-message-id="${CSS.escape(id)}"]`)
        if (!row) {
          missing.push(id)
          continue
        }
        since.delete(id)
        let slot = row.querySelector<HTMLElement>(`:scope > .${SLOT}`)
        if (!slot) {
          slot = document.createElement('div')
          slot.className = SLOT
          row.appendChild(slot)
        }
        found.set(id, slot)
      }
      setSlots((prev) => (prev.size === found.size && [...found].every(([id, s]) => prev.get(id) === s) ? prev : found))
      const now = Date.now()
      missing.forEach((id) => {
        if (!since.has(id)) since.set(id, now)
      })
      const gone = missing.filter((id) => now - (since.get(id) ?? now) >= grace)
      setLost((prev) => (prev.join('\n') === gone.join('\n') ? prev : gone))
    }
    scan()
    // our own slot going in is not a change worth looking again for
    const ours = (n: Node) => n instanceof HTMLElement && n.classList.contains(SLOT)
    const watch = new MutationObserver((records) => {
      if (records.every((r) => [...r.addedNodes, ...r.removedNodes].every(ours))) return
      scan()
    })
    watch.observe(el, { childList: true, subtree: true })
    // the wait runs out with no change to wake the scan, so look once more after it
    const late = window.setTimeout(scan, grace + 50)
    return () => {
      watch.disconnect()
      window.clearTimeout(late)
    }
  }, [root, key, grace])
  return { slots, lost }
}

/**
 * The template cards of the conversation, each under its own message in the thread. Returns the cards that found no
 * row, drawn by the caller above the box.
 */
export default function TemplateCards({ root, cards, onOpen }: { root: RefObject<HTMLElement | null>; cards: readonly MadeCard[]; onOpen: (templateKey: string) => void }) {
  const { slots, lost } = useRowSlots(
    root,
    cards.map((c) => c.id),
  )
  const away = cards.filter((c) => lost.includes(c.id))
  return (
    <>
      {cards.map((c) => {
        const slot = slots.get(c.id)
        return slot ? createPortal(<div className="tc-made">
              <MadeCardButton card={c} onOpen={onOpen} />
            </div>, slot, c.id) : null
      })}
      {away.length ? (
        <div className="tc-made tc-made-lost">
          {away.map((c) => (
            <MadeCardButton key={c.id} card={c} onOpen={onOpen} />
          ))}
        </div>
      ) : null}
    </>
  )
}
