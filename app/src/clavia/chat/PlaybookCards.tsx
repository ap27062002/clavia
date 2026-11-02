// The playbook card the copilot draws in a reply ("<name> · Playbook · v1"), made ours:
// the Playbooks list's ruled-paper mark in place of the platform's blue glyph (LB-233), and,
// where the chat says so, a click that opens the playbook beside the chat (LB-217, LB-218),
// and, where the chat knows it, the playbook's own version in place of the agent copy's (PB-07).
// A card the chat has moved past is one too: same mark, same click (LB-289).
import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { PlaybookMark } from '@/clavia/artifact/components/icons'

const CARD = '[data-type="interface-thumbnail"], [data-type="card-thumbnail"]'
const SUBTITLE = '[data-block-type="Typography"][data-variant="text-xs"]'

/** The subtitle a playbook card shows for the playbook at this version. */
export const cardSubtitle = (version: number) => `Playbook · v${version}`

/** What an earlier card of the chat says: the copilot's own count is not the playbook's (LB-289). */
export const EARLIER_SUBTITLE = 'Playbook · earlier version'

/**
 * A copilot card is a playbook's when its subtitle reads "Playbook · v<n>", or, on a card the
 * chat has moved past, "Playbook · v<n> · Latest is v<m>" (LB-289). The card carries no
 * artifact type in the DOM, so its own subtitle element is matched whole, never a wrapped title
 * line; `textContent` reads it without forcing layout.
 */
const PLAYBOOK_SUB = /^\s*Playbook\s*·\s*v\d+\s*(·\s*Latest is v\d+\s*)?$/
const subtitleOf = (card: HTMLElement) => card.querySelector(SUBTITLE)?.textContent ?? ''
export const isPlaybookSubtitle = (text: string) => PLAYBOOK_SUB.test(text)
const isPlaybookCard = (card: HTMLElement) => isPlaybookSubtitle(subtitleOf(card))
/** an earlier card: the copilot names a later version as the latest */
export const isEarlierSubtitle = (text: string) => isPlaybookSubtitle(text) && /Latest is v\d+/.test(text)

/**
 * Shows `text` in place of the card's own subtitle. The copilot's element is left as it is and
 * hidden in CSS (`[data-lb-sub]`); ours sits after it, dressed in the same classes, so the card
 * still reads as the copilot drew it and `isPlaybookCard` still reads the copilot's words.
 */
function relabel(card: HTMLElement, text: string | undefined) {
  const sub = card.querySelector<HTMLElement>(SUBTITLE)
  if (!sub) return
  let ours = sub.nextElementSibling?.classList.contains('lb-pbsub') ? (sub.nextElementSibling as HTMLElement) : null
  if (!text) {
    ours?.remove()
    delete sub.dataset.lbSub
    return
  }
  if (!ours) {
    ours = document.createElement('span')
    sub.after(ours)
  }
  ours.className = `${sub.className} lb-pbsub`
  if (ours.textContent !== text) ours.textContent = text
  sub.dataset.lbSub = ''
}

/**
 * The copilot's playbook cards, made ours. Like ClaviaAvatars, each card's icon gets a slot of
 * OUR own appended to it, never a change to the copilot's own nodes, and the mark is
 * portalled into that slot; the copilot's glyph is hidden in CSS.
 *
 * `version`, when given, is what each card's subtitle says instead of the agent copy's own
 * version.
 *
 * `onOpen`, when given, is what a click on a card does: the copilot in its `sm` layout has no
 * canvas, so its own click only sets a preview nobody shows. The click is caught before the
 * copilot's.
 */
export default function PlaybookCards({
  root,
  onOpen,
  version,
}: {
  root: RefObject<HTMLDivElement | null>
  onOpen?: () => void
  /** the playbook's current version, when every card in this chat is that one playbook's */
  version?: number
}) {
  const [slots, setSlots] = useState<HTMLElement[]>([])
  const open = useRef(onOpen)
  open.current = onOpen
  const label = version != null ? cardSubtitle(version) : undefined
  useEffect(() => {
    const el = root.current
    if (!el) return
    el.dataset.lbCards = ''
    const scan = () => {
      frame = 0
      const found: HTMLElement[] = []
      el.querySelectorAll<HTMLElement>(CARD).forEach((card) => {
        // a card draws its words a moment after its frame: unmarked until it says what it is.
        // Every card's own icon is hidden from its first paint (`[data-lb-cards]` in CSS), so the
        // platform's blue glyph never flashes before the mark; a card that turns out NOT to be a
        // playbook's gets its icon back once its subtitle says what it is.
        if (!('lbPlaybook' in card.dataset) && !isPlaybookCard(card)) {
          if (card.querySelector(SUBTITLE)?.textContent?.trim()) card.dataset.lbOther = ''
          return
        }
        delete card.dataset.lbOther
        card.dataset.lbPlaybook = ''
        // an earlier card: the agent copy's count ("v1 · Latest is v3") is not the playbook's
        // own versions, so it says only that it is an earlier one
        relabel(card, label && (isEarlierSubtitle(subtitleOf(card)) ? EARLIER_SUBTITLE : label))
        const icon = card.querySelector<HTMLElement>('[data-block-type="Icon"]')
        if (!icon) return
        let slot = icon.querySelector<HTMLElement>(':scope > .lb-pbmark-slot')
        if (!slot) {
          slot = document.createElement('span')
          slot.className = 'lb-pbmark-slot'
          icon.appendChild(slot)
        }
        found.push(slot)
      })
      setSlots((prev) => (prev.length === found.length && prev.every((x, i) => x === found[i]) ? prev : found))
    }
    // once a frame at most, however many tokens a streaming reply writes in it
    let frame = 0
    const later = () => {
      if (!frame) frame = requestAnimationFrame(scan)
    }
    scan()
    const watch = new MutationObserver(later)
    watch.observe(el, { childList: true, subtree: true, characterData: true })
    const click = (e: MouseEvent) => {
      if (!open.current) return
      const card = (e.target as Element | null)?.closest<HTMLElement>(CARD)
      if (!card || !el.contains(card) || !isPlaybookCard(card)) return
      // a control of the card's own (a menu, a download) keeps its own click
      const control = (e.target as Element).closest('button, a, [role="button"], [role="menuitem"]')
      if (control && control !== card && card.contains(control)) return
      e.preventDefault()
      e.stopPropagation()
      open.current()
    }
    el.addEventListener('click', click, true)
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
      delete el.dataset.lbCards
      el.removeEventListener('click', click, true)
    }
  }, [root, label])
  return <>{slots.map((slot, i) => createPortal(<PlaybookMark />, slot, `pb${i}`))}</>
}
