// Clavia's quill in place of the copilot's letter avatar, for every chat that mounts the
// platform copilot (Ask about a request, New Chat, a playbook's chat).
import { useEffect, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { ClaviaQuill } from '@/clavia/Quill'

/**
 * Clavia's quill in place of the copilot's letter avatar.
 *
 * The agent has no picture on the tenant, so the copilot draws a bare "C". Each avatar gets a
 * slot of OUR own appended to it — never a change to the copilot's own nodes, which its
 * React owns — and the quill is portalled into that slot. The letter is hidden in CSS.
 */
export default function ClaviaAvatars({ root }: { root: RefObject<HTMLDivElement | null> }) {
  const [slots, setSlots] = useState<HTMLElement[]>([])
  useEffect(() => {
    const el = root.current
    if (!el) return
    const scan = () => {
      const found: HTMLElement[] = []
      el.querySelectorAll<HTMLElement>('.MuiAvatar-root').forEach((av) => {
        let slot = av.querySelector<HTMLElement>(':scope > .lb-quill-slot')
        if (!slot) {
          slot = document.createElement('span')
          slot.className = 'lb-quill-slot'
          av.appendChild(slot)
        }
        found.push(slot)
      })
      setSlots((prev) => (prev.length === found.length && prev.every((x, i) => x === found[i]) ? prev : found))
    }
    scan()
    const watch = new MutationObserver(scan)
    watch.observe(el, { childList: true, subtree: true })
    return () => watch.disconnect()
  }, [root])
  return <>{slots.map((slot, i) => createPortal(<ClaviaQuill tone="paper" />, slot, `q${i}`))}</>
}
