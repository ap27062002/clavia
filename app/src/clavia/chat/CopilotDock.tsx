// The composer under a copilot chat: ours, not the copilot's, so the chat keeps what every other
// chat's composer has — the + menu (files and tools), dictation and the model picker (LB-229,
// LB-274). It sends through the copilot, and its send button is Stop while Clavia answers. The
// copilot's own composer is hidden by `data-own-composer="true"` on the chat's box (clavia.css).
import { useEffect, useRef } from 'react'
import { useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import Composer from '@/clavia/chat/Composer'
import { FILES_ONLY_TEXT } from '@/data/composerAttachments'
import { dockInsets } from '@/clavia/chat/dockInsets'

/** The copilot's message column (760px at most): Clavia's replies first, else any message. */
const COLUMN = '[class*="max-w-[var(--copilot-chat-message-max-width)]"]'
const REPLY_COLUMN = `${COLUMN}[data-message-type="brand"]`

/**
 * Pads the dock to the copilot's message column, so the composer sits in it, centred as the
 * messages are and as wide (LB-274). The copilot's row insets depend on its size and on whether
 * the scrollbar overlays the page, so the column is measured rather than assumed. Until the chat
 * has a message the CSS defaults (the copilot's own insets) hold.
 */
function useColumnInsets(dock: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = dock.current
    const chat = el?.closest('.cv-copilot')?.querySelector<HTMLElement>('.cv-copilot-chat')
    if (!el || !chat) return
    let column: HTMLElement | null = null
    let frame = 0
    const measure = () => {
      frame = 0
      if (!column?.isConnected) column = chat.querySelector<HTMLElement>(REPLY_COLUMN) ?? chat.querySelector<HTMLElement>(COLUMN)
      const insets = column ? dockInsets(el.getBoundingClientRect(), column.getBoundingClientRect()) : null
      for (const [k, v] of Object.entries(insets ?? { l: null, r: null, w: null })) {
        if (v == null) el.style.removeProperty(`--lb-col-${k}`)
        else el.style.setProperty(`--lb-col-${k}`, `${v}px`)
      }
    }
    const later = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    const sizes = new ResizeObserver(later)
    sizes.observe(el)
    sizes.observe(chat)
    // a first message, or another chat's: look again only while there is no column to measure
    const watch = new MutationObserver(() => {
      if (!column?.isConnected) later()
    })
    watch.observe(chat, { childList: true, subtree: true })
    return () => {
      sizes.disconnect()
      watch.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [dock])
}

export default function CopilotDock({ placeholder = 'Write a message…', hidden }: { placeholder?: string; hidden?: boolean }) {
  const { sendMessage, stopResponse } = useCopilotActions()
  const { isGenerating } = useCopilotStatus()
  const dock = useRef<HTMLDivElement>(null)
  useColumnInsets(dock)
  return (
    <div ref={dock} className="thread-dock lb-copilot-dock" hidden={hidden}>
      <Composer
        mini
        ariaLabel="Write a message"
        placeholder={placeholder}
        copilot={{ agentId: CLAVIA_AGENT_ID }}
        generating={isGenerating}
        onStop={stopResponse}
        onSend={(text, extra) => {
          if (isGenerating) return false
          const files = extra?.attachments
          sendMessage({ message: text.trim() || (files?.length ? FILES_ONLY_TEXT : text), ...(files?.length ? { attachments: files } : {}) })
        }}
      />
    </div>
  )
}
