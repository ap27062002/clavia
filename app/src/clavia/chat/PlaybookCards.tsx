// The playbook card the copilot draws in a reply ("<name> · Playbook · v1"), made ours:
// the Playbooks list's ruled-paper mark in place of the platform's blue glyph (LB-233), and,
// where the chat says so, a click that opens the playbook beside the chat (LB-217, LB-218).
import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { PlaybookMark } from '@/clavia/artifact/components/icons'

const CARD = '[data-type="interface-thumbnail"], [data-type="card-thumbnail"]'

/** A copilot card is a playbook's when its second line reads "Playbook · v<n>". */
const isPlaybookCard = (card: HTMLElement) => /^\s*Playbook\b/m.test(card.innerText.split('\n').filter(Boolean)[1] ?? '')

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
      const found: HTMLElement[] = []
      el.querySelectorAll<HTMLElement>(CARD).forEach((card) => {
        // a card draws its words a moment after its frame: unmarked until it says what it is
        if (!isPlaybookCard(card)) return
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
    scan()
    const watch = new MutationObserver(scan)
    watch.observe(el, { childList: true, subtree: true, characterData: true })
    const click = (e: MouseEvent) => {
      if (!open.current) return
      const card = (e.target as Element | null)?.closest<HTMLElement>(CARD)
      if (!card || !el.contains(card) || !isPlaybookCard(card)) return
      e.preventDefault()
      e.stopPropagation()
      open.current()
    }
    el.addEventListener('click', click, true)
    return () => {
      watch.disconnect()
      el.removeEventListener('click', click, true)
    }
  }, [root])
  return <>{slots.map((slot, i) => createPortal(<PlaybookMark />, slot, `pb${i}`))}</>
}
