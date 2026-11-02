// The request, in the Submit with AI chat itself (LB-277), as the prototype's request chat has it
// (proto:src/intake-ai.js `m.artifact` and `m.suggest`): under Clavia's latest reply, a card for
// the request ("<title> · Request", Open) and the suggestions for the next turn.
//
// The backend posts its own card into the chat on the draft's first change (an `intake_viewer`
// canvas), and the copilot drops it ("Unhandled canvas payload intake_viewer"), so the chat
// showed only words. This draws the card from the draft the panel beside the chat already reads
// (useChatDraft), so the two never disagree.
//
// The copilot's thread is its own DOM. Like PlaybookCards, this never changes the copilot's
// nodes: it appends two slots of OUR own to the latest reply, the card's inside the reply and the
// suggestions' after the reply's copy / like / dislike row, portals into them, and moves them
// when a newer reply arrives.
import { useEffect, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { chatRequestArtifact } from '@/clavia/artifact/getArtifactState'
import { CHAT_REQUEST_D } from '@/clavia/artifact/viewers/ChatRequestArtifact'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { requestSuggestions } from '@/clavia/assistant/requestSuggestions'
import { useChatDraft, useChatDraftRefresh } from '@/clavia/assistant/useChatDraft'

/** Clavia's replies: the copilot marks each message row by who wrote it */
const REPLY = '[data-message-type="brand"] [data-message-id]'
/** the card's slot: the last child of the reply's body, so above its copy / like / dislike row */
const SLOT = 'lb-rq-slot'
/**
 * The suggestions' slot: the last child of the reply's column, after that row, as the enterprise
 * chat has them. The row is the body's sibling, not inside it, so a slot in the body put the
 * suggestions above the thumbs. The row mounts once the reply is done, after this slot, and
 * `order` (clavia.css, .lb-rq-sugg-slot) keeps the slot last.
 */
const SUGG_SLOT = 'lb-rq-sugg-slot'
const OURS = [SLOT, SUGG_SLOT]
const OURS_SEL = OURS.map((c) => `.${c}`).join(', ')

const SUGG_AR = (
  <span className="sugg-ar" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3v5.5a2 2 0 0 0 2 2h6.5" />
      <path d="M10 8l2.5 2.5L10 13" />
    </svg>
  </span>
)

type Slots = { card: HTMLElement; sugg: HTMLElement }

/** Our slot `cls` as a child of `host`: the one there, or a new one appended. */
function slotIn(host: HTMLElement, cls: string): HTMLElement {
  const there = host.querySelector<HTMLElement>(`:scope > .${cls}`)
  if (there) return there
  const slot = document.createElement('div')
  slot.className = cls
  host.appendChild(slot)
  return slot
}

/** Keeps our two slots on the latest reply, and answers them. */
function useLatestReplySlots(root: RefObject<HTMLDivElement | null>): Slots | null {
  const [slots, setSlots] = useState<Slots | null>(null)
  useEffect(() => {
    const el = root.current
    if (!el) return
    let frame = 0
    const scan = () => {
      frame = 0
      const replies = el.querySelectorAll<HTMLElement>(REPLY)
      const last = replies[replies.length - 1]
      const column = last?.closest<HTMLElement>('[data-message-type="brand"]')
      const next = last && column ? { card: slotIn(last, SLOT), sugg: slotIn(column, SUGG_SLOT) } : null
      // the reply's words can land after the card's slot (the row is there before its words), so
      // the slot goes back to the end, under them (LB-285)
      if (last && next && last.lastElementChild !== next.card) last.appendChild(next.card)
      // one pair only: a reply that is no longer the latest gives its slots up
      el.querySelectorAll<HTMLElement>(OURS_SEL).forEach((s) => {
        if (s !== next?.card && s !== next?.sugg) s.remove()
      })
      setSlots((prev) => (prev?.card === next?.card && prev?.sugg === next?.sugg ? prev : next))
    }
    const later = () => {
      if (!frame) frame = requestAnimationFrame(scan)
    }
    scan()
    const ours = (n: Node) => n instanceof HTMLElement && OURS.some((c) => n.classList.contains(c))
    const watch = new MutationObserver((records) => {
      // our own slots going in or out are not a change worth looking again for
      if (records.every((r) => [...r.addedNodes, ...r.removedNodes].every(ours))) return
      later()
    })
    watch.observe(el, { childList: true, subtree: true })
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
      el.querySelectorAll(OURS_SEL).forEach((s) => s.remove())
    }
  }, [root])
  return slots
}

/**
 * Inside the copilot's provider: tells the card which chat is open and how to send into it, and
 * keeps that chat's draft fresh. Submit with AI mounts it, and so does New Chat, because History
 * reopens a Submit with AI conversation there (at /chat/c/<id>), and without it the request card
 * was gone (LB-287).
 */
export function RequestChatBridge() {
  const { chatId, isGenerating } = useCopilotStatus()
  const { sendMessage } = useCopilotActions()
  const set = useAssistantBridge((s) => s.set)
  useEffect(() => set({ caseId: chatId && chatId !== 'new' ? chatId : undefined }), [chatId, set])
  useEffect(() => set({ busy: isGenerating }), [isGenerating, set])
  useEffect(() => set({ send: (message: string) => sendMessage({ message }) }), [sendMessage, set])
  useEffect(() => () => set({ caseId: undefined, send: undefined, busy: false }), [set])
  useChatDraftRefresh()
  return null
}

export default function RequestChatCard({ root }: { root: RefObject<HTMLDivElement | null> }) {
  const slots = useLatestReplySlots(root)
  const view = useChatDraft()?.view
  const busy = useAssistantBridge((s) => s.busy)
  const send = useAssistantBridge((s) => s.send)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  // Not while Clavia is still writing (LB-285): the reply's row is there before its words, so a
  // card drawn then sat ABOVE the reply. It comes in once the reply is finished, under it.
  if (!slots || !view || view.state === 'empty' || busy) return null
  const suggestions = requestSuggestions(view)
  const open = () => useArtifactStore.getState().openArtifact(chatRequestArtifact(), { route: pathname })

  return (
    <>
      {createPortal(
        <div className="lb-rq-chat">
          <button className="artifact" type="button" onClick={open}>
            <span className="artifact-ico lb-rq-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CHAT_REQUEST_D }} />
            </span>
            <span className="artifact-text">
              <span className="artifact-name">{view.title || 'New request'}</span>
              <span className="artifact-sub">Request</span>
            </span>
            <span className="artifact-open">Open</span>
          </button>
        </div>,
        slots.card,
      )}
      {suggestions.length > 0 &&
        createPortal(
          <div className="lb-rq-chat sugg">
            <div className="sugg-h">Suggestions</div>
            {suggestions.map((s) => (
              <button
                key={s.text}
                className="sugg-it"
                type="button"
                disabled={s.kind === 'say' && !send}
                onClick={() => (s.kind === 'open' ? navigate(`/intake/${s.number}`) : send?.(s.text))}
              >
                {SUGG_AR}
                <span>{s.text}</span>
              </button>
            ))}
          </div>,
          slots.sugg,
        )}
    </>
  )
}
