// The playbook card the copilot draws in a reply ("<name> · Playbook · v1"), made ours:
// the Playbooks list's ruled-paper mark in place of the platform's blue glyph (LB-233), and,
// where the chat says so, a click that opens the playbook beside the chat (LB-217, LB-218).
import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { PlaybookMark } from '@/clavia/artifact/components/icons'

const CARD = '[data-type="interface-thumbnail"], [data-type="card-thumbnail"]'

/**
 * A copilot card is a playbook's when its subtitle reads exactly "Playbook · v<n>". The card
 * carries no artifact type in the DOM, so its own subtitle element is matched whole, never a
 * wrapped title line; `textContent` reads it without forcing layout.
 */
const isPlaybookCard = (card: HTMLElement) =>
  /^\s*Playbook\s*·\s*v\d+\s*$/.test(card.querySelector('[data-block-type="Typography"][data-variant="text-xs"]')?.textContent ?? '')

/**
 * The copilot's playbook cards, made ours. Like ClaviaAvatars, each card's icon gets a slot of
 * OUR own appended to it, never a change to the copilot's own nodes, and the mark is
 * portalled into that slot; the copilot's glyph is hidden in CSS.
 *
 * `onOpen`, when given, is what a click on a card does: the copilot in its `sm` layout has no
 * canvas, so its own click only sets a preview nobody shows. The click is caught before the
 * copilot's.
 */
export default function PlaybookCards({ root, onOpen }: { root: RefObject<HTMLDivElement | null>; onOpen?: () => void }) {
  const [slots, setSlots] = useState<HTMLElement[]>([])
  const open = useRef(onOpen)
  open.current = onOpen
  useEffect(() => {
    const el = root.current
    if (!el) return
    const scan = () => {
      frame = 0
      const found: HTMLElement[] = []
      el.querySelectorAll<HTMLElement>(CARD).forEach((card) => {
        // a card draws its words a moment after its frame: unmarked until it says what it is
        if (!('lbPlaybook' in card.dataset) && !isPlaybookCard(card)) return
        card.dataset.lbPlaybook = ''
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
      el.removeEventListener('click', click, true)
    }
  }, [root])
  return <>{slots.map((slot, i) => createPortal(<PlaybookMark />, slot, `pb${i}`))}</>
}
