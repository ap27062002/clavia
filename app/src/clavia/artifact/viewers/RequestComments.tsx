// Commenting on the draft request beside a Submit with AI chat (LB-275), as the prototype's
// artifacts have it (proto:src/artifacts.js `commentLayer`): arm the comment button, click the
// part of the request you mean, and say what should change. "Add comment" keeps the note in the
// chat's Comments, where the people it is shared with read it; "Send to Assistant" sends it into
// the chat, naming the place, so Clavia changes the request.
//
// The note names the place it is about, because a comment saved as words alone ("make it
// Friday") loses what was clicked. The prototype pins a face on the place; here the chat's
// Comments panel keeps it, since a pin would be gone on the next read of the card.
import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { commentMessage } from '@/clavia/assistant/requestSuggestions'
import { failureMessage } from '@/data'
import { useChatCommentActions } from '@/data/chatComments'
import { useSignedInUser } from '@/data/signedInUser'

/** what can be commented on: the title, the summary, a section, a row, and the banner */
const ANCHOR = '.rqb-title, .rqb-sum, .rqv-h, .rqb-row, .rqb-need'

const CLOSE = '<path d="M6 6l12 12M18 6L6 18"/>'

/** what to call the place that was clicked: a row by its label, a part by its words */
export function commentWhere(anchor: Element): string {
  const trim = (s: string | null | undefined, n = 46) => {
    const t = (s ?? '').replace(/\s+/g, ' ').trim()
    return t.length > n ? `${t.slice(0, n - 1)}…` : t
  }
  if (anchor.classList.contains('rqb-row')) return trim(anchor.querySelector('.rqd-l')?.textContent) || 'a detail'
  if (anchor.classList.contains('rqb-title')) return 'the title'
  if (anchor.classList.contains('rqb-sum')) return 'the summary'
  if (anchor.classList.contains('rqb-need')) return trim(anchor.querySelector('b')?.textContent) || 'what legal needs'
  return trim(anchor.textContent) || 'the request'
}

const BUBBLE = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.4a7.9 7.9 0 0 1-8.5 7.9c-.9 0-1.8-.1-2.6-.4l-4.9 1.6 1.6-4.1a7.6 7.6 0 0 1-1.6-4.7 7.9 7.9 0 0 1 8.5-7.9 8 8 0 0 1 7.5 7.6z" />
    <path d="M12 8.9v4.6M9.7 11.2h4.6" />
  </svg>
)

/** The header's "Comment on something" button. */
export function RequestCommentButton({ on, onToggle, disabled }: { on: boolean; onToggle: () => void; disabled?: boolean }) {
  return (
    <button
      className="icon-btn icon-btn-canvas xp-comment"
      type="button"
      aria-pressed={on}
      aria-label="Comment on something"
      title={disabled ? 'There is nothing to comment on until the request takes shape' : 'Comment on something'}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
    >
      {BUBBLE}
    </button>
  )
}

interface Open {
  where: string
  x: number
  y: number
}

/**
 * While `on`, a click on a part of the request opens "What should change?" there. Listens on the
 * card's shell, in the capture phase, so the click picks a place instead of doing anything else.
 */
export function RequestCommentLayer({ shell, on, onDone }: { shell: RefObject<HTMLElement | null>; on: boolean; onDone: () => void }) {
  const [open, setOpen] = useState<Open | null>(null)
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)
  const box = useRef<HTMLTextAreaElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  const caseId = useAssistantBridge((s) => s.caseId)
  const send = useAssistantBridge((s) => s.send)
  const { userId } = useSignedInUser()
  const comments = useChatCommentActions(caseId)

  useEffect(() => {
    const el = shell.current
    if (!el) return
    el.dataset.commenting = String(on)
    if (!on) {
      setOpen(null)
      return
    }
    const click = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest(ANCHOR)
      if (!anchor || !el.contains(anchor)) return
      e.preventDefault()
      e.stopPropagation()
      setText('')
      setOpen({ where: commentWhere(anchor), x: e.clientX, y: e.clientY })
    }
    el.addEventListener('click', click, true)
    return () => {
      el.removeEventListener('click', click, true)
      el.dataset.commenting = 'false'
    }
  }, [shell, on])

  // placed beside the click, kept inside the window
  useEffect(() => {
    const p = pop.current
    if (!open || !p) return
    const w = p.offsetWidth
    const h = p.offsetHeight
    p.style.left = `${Math.max(12, Math.min(open.x - w / 2, window.innerWidth - w - 12))}px`
    p.style.top = `${open.y + h + 16 > window.innerHeight ? open.y - h - 10 : open.y + 10}px`
    box.current?.focus()
  }, [open])

  if (!open) return null
  const words = text.trim()
  const close = () => {
    setOpen(null)
    onDone()
  }
  const add = async () => {
    if (!words) return box.current?.focus()
    if (!caseId || !userId) return toast('Send a message first. Comments are kept on a saved chat.')
    setSaving(true)
    try {
      await comments.add(userId, commentMessage(open.where, words))
      toast('Comment added.')
      close()
    } catch (e) {
      toast.error(failureMessage(e, 'The comment was not added. Try again.'))
    } finally {
      setSaving(false)
    }
  }
  const toAssistant = () => {
    if (!words) return box.current?.focus()
    if (!send) return toast('Clavia is still starting. Try again in a moment.')
    send(commentMessage(open.where, words))
    close()
  }

  return createPortal(
    <div ref={pop} className="cmt-pop" role="dialog" aria-label="Comment">
      <div className="cmt-head">
        <span className="cmt-t">What should change?</span>
        <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" onClick={close}>
          <svg className="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" dangerouslySetInnerHTML={{ __html: CLOSE }} />
        </button>
      </div>
      <textarea
        ref={box}
        className="cmt-box"
        rows={3}
        placeholder="Describe the issue or suggestion…"
        aria-label="Comment"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') close()
        }}
      />
      <div className="cmt-acts">
        <button className="btn" type="button" disabled={saving} onClick={() => void add()}>
          Add comment
        </button>
        <button className="btn btn--primary" type="button" disabled={saving} onClick={toAssistant}>
          Send to Assistant
        </button>
      </div>
    </div>,
    // inside the app's root, where Clavia's tokens are (scoped to .cv-app)
    document.querySelector('.cv-app') ?? document.body,
  )
}
