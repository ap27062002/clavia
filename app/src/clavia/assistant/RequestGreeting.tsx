// Clavia's greeting stays at the top of a Submit with AI conversation after the first message,
// as the prototype's request chat keeps it: there it is the thread's first message
// (proto:src/intake-ai.js "answer: 'Tell me what you need from legal, in your own words.").
// The greeting is written here, not sent by the agent, so the copilot's thread does not hold
// it (LB-475).
//
// The copilot owns its message list, so a slot of OUR own is put first in it and the greeting
// is portalled there. The copilot adds older messages before its own first message, so the
// slot stays first; if it is ever moved, it is put back.
import { useEffect, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { ClaviaQuill } from '@/clavia/Quill'

const LIST = '.copilot-chat-list-container'
const SLOT = 'lb-greeting-slot'

export default function RequestGreeting({ root, text }: { root: RefObject<HTMLElement | null>; text: string }) {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  useEffect(() => {
    const el = root.current
    if (!el) return
    const own = document.createElement('div')
    own.className = SLOT
    const place = () => {
      const list = el.querySelector<HTMLElement>(LIST)
      if (!list) return
      if (list.firstElementChild !== own) list.prepend(own)
      setSlot(own)
    }
    place()
    const watch = new MutationObserver(place)
    watch.observe(el, { childList: true, subtree: true })
    return () => {
      watch.disconnect()
      own.remove()
    }
  }, [root])
  return slot
    ? createPortal(
        <div className="lb-greeting" data-test-id="request-greeting">
          <div className="lb-greeting-in">
            <span className="lb-greeting-av" aria-hidden="true">
              <ClaviaQuill tone="paper" state="static" />
            </span>
            <p className="lb-greeting-t">{text}</p>
          </div>
        </div>,
        slot,
      )
    : null
}
