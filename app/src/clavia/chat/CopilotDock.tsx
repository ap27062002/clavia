// The composer under a copilot chat: ours, not the copilot's, so every chat has the same one —
// the + menu (files, a folder and tools), dictation and the model picker (LB-229, LB-274). It
// sends through the copilot, and its send button is Stop while Clavia answers.
//
// The chat's box (a sibling of this dock under the copilot's provider) carries
// `data-own-composer="true"`, and clavia.css hides the copilot's own composer there. The
// copilot draws its clarification card (the agent's questions) in that same input panel, in
// the composer's place; while the card is up the dock marks the box `data-lb-asking`, the panel
// shows again with the card in it, and the dock steps aside, as the composer would.
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import { toast } from 'sonner'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import { ClaviaQuill } from '@/clavia/Quill'
import Composer from '@/clavia/chat/Composer'
import { FILES_ONLY_TEXT, hasNoWords, type ComposerTool } from '@/data/composerAttachments'
import { composerSendParams } from '@/data/modelPick'
import { dockInsets, layoutBox } from '@/clavia/chat/dockInsets'
import { CONVERSATION_PLACEHOLDER, dockPlaceholder, hasStarted, showsOpening } from '@/clavia/chat/chatStart'
import { STILL_ANSWERING, sendRefusal } from '@/clavia/chat/busySend'
import { describeFromNewChat } from '@/clavia/templates/chat/templateChat'

/** The copilot's message column (760px at most): Clavia's replies first, else any message. */
const COLUMN = '[class*="max-w-[var(--copilot-chat-message-max-width)]"]'
const REPLY_COLUMN = `${COLUMN}[data-message-type="brand"]`
/** the copilot's input panel: its composer, or its clarification card in the composer's place */
const PANEL = '[data-name="copilot-input-panel"]'
/** the copilot's opening (its greeting), drawn while the chat has no message yet */
const EMPTY = '[data-type="copilot-chat-empty-state"]'
/** a message the person sent: its words' bubble (the files sent with it sit beside it, not in it) */
const USER_BUBBLE = '[data-message-type="user"] [data-message-id]'

/**
 * Marks the bubble of a message sent with files and no words (`data-lb-no-words`; clavia.css
 * hides it). Such a message goes with an invisible character as its text (FILES_ONLY_TEXT), and
 * the copilot draws a bubble for any text, so it showed as an empty grey box (LB-443).
 */
const markWordless = (chat: HTMLElement) => {
  for (const b of chat.querySelectorAll<HTMLElement>(USER_BUBBLE)) {
    // the bubble's first child holds the words; the row after it (its date, on hover) does not count
    const words = b.firstElementChild ?? b
    const none = hasNoWords(words.textContent ?? '') && !words.querySelector('img')
    if (none) b.dataset.lbNoWords = ''
    else delete b.dataset.lbNoWords
  }
}

/**
 * Whether the copilot's input panel holds its clarification card. The panel holds either the
 * composer (a ProseMirror editor) or the card; the card has buttons (its options, Close) and
 * no editor. A panel still loading has neither.
 */
const asking = (chat: HTMLElement) => {
  const panel = chat.querySelector(PANEL)
  return !!panel && !panel.querySelector('.ProseMirror') && !!panel.querySelector('button')
}

/** the chat's box, a sibling of the dock under the copilot's provider */
const chatOf = (dock: HTMLElement | null) => dock?.parentElement?.querySelector<HTMLElement>('[data-own-composer="true"]') ?? null

/**
 * Pads the dock to the copilot's message column, so the composer sits in it, centred as the
 * messages are and as wide (LB-274). The copilot's row insets depend on its size and on whether
 * the scrollbar overlays the page, so the column is measured rather than assumed. Until the chat
 * has a message the CSS defaults (the copilot's own insets) hold. Also reports when the copilot
 * shows its clarification card.
 */
function useChatBox(
  dock: React.RefObject<HTMLDivElement | null>,
  onAsking: (on: boolean) => void,
  onEmpty: (on: boolean) => void,
  onMessage: () => void,
) {
  const report = useRef(onAsking)
  report.current = onAsking
  const reportEmpty = useRef(onEmpty)
  reportEmpty.current = onEmpty
  const reportMessage = useRef(onMessage)
  reportMessage.current = onMessage
  useEffect(() => {
    const el = dock.current
    const chat = chatOf(el)
    if (!el || !chat) return
    let column: HTMLElement | null = null
    let frame = 0
    const measure = () => {
      frame = 0
      if (!column?.isConnected) column = chat.querySelector<HTMLElement>(REPLY_COLUMN) ?? chat.querySelector<HTMLElement>(COLUMN)
      // the column's laid-out box, not its drawn one: a sent message still sliding into place
      // would otherwise leave the box off the column for good (LB-1562)
      const insets = column ? dockInsets(el.getBoundingClientRect(), layoutBox(column, el)) : null
      for (const [k, v] of Object.entries(insets ?? { l: null, r: null, w: null })) {
        if (v == null) el.style.removeProperty(`--lb-col-${k}`)
        else el.style.setProperty(`--lb-col-${k}`, `${v}px`)
      }
    }
    const later = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    const look = () => {
      markWordless(chat)
      const on = asking(chat)
      if (on) chat.dataset.lbAsking = ''
      else delete chat.dataset.lbAsking
      report.current(on)
      // no message yet: the dock draws Clavia's home over the copilot's greeting (`.is-opening`).
      // While the copilot is still loading it shows neither; the dock keeps what it had, so a
      // new chat does not paint the docked composer first and then jump to the middle.
      const message = !!chat.querySelector(COLUMN)
      if (message) reportMessage.current()
      if (chat.querySelector(EMPTY)) reportEmpty.current(true)
      else if (message) reportEmpty.current(false)
    }
    measure()
    look()
    const sizes = new ResizeObserver(() => {
      later()
      look()
    })
    sizes.observe(el)
    sizes.observe(chat)
    const watch = new MutationObserver(() => {
      // a first message, or another chat's: measure again only while there is no column
      if (!column?.isConnected) later()
      look()
    })
    watch.observe(chat, { childList: true, subtree: true })
    return () => {
      sizes.disconnect()
      watch.disconnect()
      cancelAnimationFrame(frame)
      delete chat.dataset.lbAsking
    }
  }, [dock])
}

export default function CopilotDock({
  placeholder = CONVERSATION_PLACEHOLDER,
  hidden,
  home = false,
  fresh = false,
  keepTools,
  beforeSend,
}: {
  placeholder?: string
  hidden?: boolean
  /** the tools ticked in the box this one replaces, so a tick stays on after a send (LB-1764) */
  keepTools?: { current: ReadonlySet<ComposerTool> }
  /**
   * New Chat only: before its first message the dock is Clavia's home. Every other chat (a
   * playbook's Edit with chat, Submit with AI, Ask about a request) keeps the docked composer
   * from its first paint, empty or not (LB-292).
   */
  home?: boolean
  /** a new chat (no conversation to resume): with `home`, it opens on Clavia's home from the first paint */
  fresh?: boolean
  /** the screen's say over typed words before they go: true when it took them (a template chat's apply words) */
  beforeSend?: (text: string) => boolean
}) {
  const { sendMessage, stopResponse } = useCopilotActions()
  const { isGenerating, chatId } = useCopilotStatus()
  const navigate = useNavigate()
  const dock = useRef<HTMLDivElement>(null)
  // the copilot's clarification card takes the composer's place
  const [asked, setAsked] = useState(false)
  // before the first message the dock is Clavia's home: the quill, the heading and the tall box
  const [empty, setEmpty] = useState(fresh)
  // once sent, or once a message or a reply shows, the chat has started for good: the copilot can
  // draw its empty state again while the new conversation loads, and that must not bring back the
  // home or the copilot's landing (LB-485)
  const [started, setStarted] = useState(false)
  const start = useCallback(() => setStarted(true), [])
  useChatBox(dock, setAsked, setEmpty, start)
  if (!started && hasStarted(false, { generating: isGenerating })) setStarted(true)
  const opening = showsOpening({ home, empty, started })
  // the box marked started hides the copilot's own landing (clavia.css)
  useEffect(() => {
    const chat = chatOf(dock.current)
    if (!chat || !started) return
    chat.dataset.lbStarted = ''
    return () => {
      delete chat.dataset.lbStarted
    }
  }, [started])
  return (
    <div ref={dock} className={`thread-dock lb-copilot-dock${opening ? ' is-opening home' : ''}`} hidden={hidden || asked}>
      {opening ? (
        <div className="home-head">
          <ClaviaQuill tone="paper" className="home-glyph" state="greet" then="idle" />
          <h1 className="display">How can I help you today?</h1>
        </div>
      ) : null}
      <Composer
        mini={!opening}
        // the opening's box is the reference's Home box (LB-495): the full box, + on the left,
        // the model picker and a send arrow that stays on the right
        keepSend={opening}
        // a box that another box replaces (Submit with AI's opening) shares the tick's holder, so a
        // tick set there is still on here (LB-1764)
        keepTools={keepTools}
        // the opening's box is named as the prototype's ("Ask anything"); a conversation's says Write a message
        ariaLabel={opening ? 'Ask anything' : 'Write a message'}
        placeholder={dockPlaceholder({ home, opening, placeholder })}
        copilot={{ agentId: CLAVIA_AGENT_ID }}
        // New Chat's box, the home's and the docked one's, carries the model picker (LB-1562)
        modelPicker={home}
        // the saved chat's people head the @ menu (chat-thread.tag-in-an-ask)
        caseId={chatId && chatId !== 'new' ? chatId : undefined}
        surface={chatId && chatId !== 'new' ? 'thread' : 'new_chat'}
        generating={isGenerating}
        onStop={stopResponse}
        onSend={(text, extra) => {
          // the box refuses while Clavia answers, while its question card stands in the box's
          // place, and before its input panel is drawn; the words stay, and a busy press says why
          const refusal = sendRefusal({ generating: isGenerating, asking: asked, panel: !!chatOf(dock.current)?.querySelector(PANEL) })
          if (refusal === 'busy') toast(STILL_ANSWERING)
          if (refusal) return false
          if (beforeSend?.(text)) return
          const files = extra?.attachments
          // a template ask as New Chat's first message runs Templates' Describe (area F, legal-template.start-describing)
          if (opening && describeFromNewChat(text, files ?? [], navigate)) return
          // the start screen goes now, not when the copilot's thread catches up; only once the
          // copilot has drawn its input panel, as its sendMessage does nothing before it mounts
          setStarted(true)
          // a picked skill goes as its id, so Clavia loads it for this answer (LB-870); the copilot's
          // sendMessage passes its input through to the block, which reads skillIds, though its
          // type names only message and attachments
          // one merged createCaseParams for the model pick, a Create mode and the ticked tools
          // (LB-1750, LB-1764); the pure merge is composerSendParams, tested in modelPick.test.ts
          const caseParams = composerSendParams(extra).createCaseParams
          sendMessage({
            message: text.trim() || (files?.length ? FILES_ONLY_TEXT : text),
            ...(files?.length ? { attachments: files } : {}),
            ...(extra?.skillIds?.length ? { skillIds: extra.skillIds } : {}),
            // the tagged resources by type and id: the block hands referenceMentions on as the send's
            // `mentions`, for the agent's read_mentioned_item (chat-thread.tag-in-an-ask)
            ...(extra?.mentions?.length ? { referenceMentions: extra.mentions } : {}),
            ...(caseParams ? { createCaseParams: caseParams } : {}),
          } as Parameters<typeof sendMessage>[0])
        }}
      />
    </div>
  )
}
