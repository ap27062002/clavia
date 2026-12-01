// The prompt library (chat-thread.use-the-prompt-library, LB-1438): "Prompts ⌄" at the left of the
// row under the box, the opening's and the docked box's alike, opposite the model picker (LB-1562). It opens a
// list with its search focused; pinned prompts sit above a divider and the rest below it, one line
// each with a document icon. Hovering a row shows edit, delete and pin; clicking the row uses it.
// The footer's plain "New prompt" opens the create window.
//
// The list opens downward; where there is no room it is pinned to a place that fits and scrolls
// inside itself, and from the docked line that place is with its foot just above the line
// (dec.2026-11-29.a-docked-menu-sits-just-above-its-line).
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { RingNote } from '@/clavia/shared/Ring'
import { failureMessage } from '@/data/callable'
import { promptEvent, refusalOf, markLibraryRefused, usePromptList, usePromptWrites, type Prompt } from '@/data/prompts'
import { GI } from './protoIcons'
import PromptEditor from './PromptEditor'
import DeletePromptCard from './DeletePromptCard'
import { usePromptAccess } from './usePromptAccess'
import './prompts.css'
import { TruncatedText } from '@/clavia/shared/TruncatedText'

const SEARCH_WAIT_MS = 250

export default function PromptLibrary({
  docked,
  inRow = false,
  onUse,
}: {
  /** under a conversation's docked box: the list opens above when there is no room under it */
  docked: boolean
  /** in New Chat's row under the box, opposite the model picker (LB-1562); elsewhere it keeps its old place */
  inRow?: boolean
  /** puts the prompt in the box; the box selects its first placeholder */
  /** false: the box cannot take a prompt now (it said why) */
  onUse: (body: string) => void | false
}) {
  const { allowed } = usePromptAccess()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<{ prompt?: Prompt } | null>(null)
  const [deleting, setDeleting] = useState<Prompt | null>(null)
  const btn = useRef<HTMLButtonElement>(null)
  if (!allowed) return null
  return (
    <>
      <button
        ref={btn}
        type="button"
        className={`ask-prompts${inRow ? ' is-row' : docked ? ' iconbtn is-docked' : ' is-under'}${open ? ' on' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          e.stopPropagation()
          setOpen((o) => !o)
        }}
      >
        {/* the prototype's plain "Prompts ⌄", the same under the box and on the docked line */}
        <span className="ask-prompts-t">Prompts</span>
        <span className="ask-prompts-cv"><GI k="cv" /></span>
      </button>
      {open && (
        <LibraryList
          anchor={btn}
          docked={docked}
          onClose={() => setOpen(false)}
          onUse={(p) => {
            // a box that cannot take it now says why, and the list stays open
            if (onUse(p.body) === false) return
            setOpen(false)
            promptEvent('prompt_used', { kind: p.kind })
          }}
          onNew={() => {
            setOpen(false)
            setEditing({})
          }}
          onEdit={(p) => {
            setOpen(false)
            setEditing({ prompt: p })
          }}
          onDelete={(p) => setDeleting(p)}
        />
      )}
      {/* the list that opened it has shut by then: the focus goes back to Prompts */}
      {editing && <PromptEditor prompt={editing.prompt} returnTo={btn} onClose={() => setEditing(null)} />}
      {deleting && <DeletePromptCard prompt={deleting} returnTo={btn} onClose={() => setDeleting(null)} />}
    </>
  )
}

function LibraryList({
  anchor,
  docked,
  onClose,
  onUse,
  onNew,
  onEdit,
  onDelete,
}: {
  anchor: React.RefObject<HTMLButtonElement | null>
  docked: boolean
  onClose: () => void
  onUse: (p: Prompt) => void
  onNew: () => void
  onEdit: (p: Prompt) => void
  onDelete: (p: Prompt) => void
}) {
  const [q, setQ] = useState('')
  const [asked, setAsked] = useState('')
  const [act, setAct] = useState(0)
  const el = useRef<HTMLDivElement>(null)
  const listEl = useRef<HTMLDivElement>(null)
  const id = useId()
  const lib = usePromptList(asked, true)
  const writes = usePromptWrites()
  const rows = [...lib.pinned, ...lib.rest]

  // the server's search, once the typing pauses
  useEffect(() => {
    const t = setTimeout(() => setAsked(q), SEARCH_WAIT_MS)
    return () => clearTimeout(t)
  }, [q])
  useEffect(() => setAct(0), [asked])
  useEffect(() => promptEvent('prompt_library_opened'), [])

  // a refusal from the server closes the list and hides Prompts: the server is the last word
  const refusal = refusalOf(lib.error)
  useEffect(() => {
    if (refusal !== 'NOT_ALLOWED') return
    toast(failureMessage(lib.error, 'The prompt library is not open to you.'))
    markLibraryRefused()
    onClose()
  }, [refusal, lib.error, onClose])

  // placed against the button: downward, pinned to fit, or (docked) foot just above the line
  useLayoutEffect(() => {
    const m = el.current
    const a = anchor.current
    if (!m || !a) return
    const r = a.getBoundingClientRect()
    m.style.maxHeight = ''
    const h = m.offsetHeight
    const below = innerHeight - r.bottom - 6 - 12
    let top: number
    if (h <= below) top = r.bottom + 6
    else if (docked) {
      const room = r.top - 6 - 12
      if (h > room) m.style.maxHeight = `${room}px`
      top = r.top - 6 - Math.min(h, room)
    } else {
      const room = innerHeight - 24
      if (h > room) m.style.maxHeight = `${room}px`
      top = Math.max(12, Math.min(r.bottom + 6, innerHeight - 12 - Math.min(h, room)))
    }
    m.style.top = `${Math.round(top)}px`
    m.style.left = `${Math.round(Math.max(12, Math.min(r.left, innerWidth - 12 - m.offsetWidth)))}px`
  }, [anchor, docked, rows.length, lib.loading, lib.error])

  // a click outside closes it; the windows it opens are not outside
  useEffect(() => {
    const down = (e: MouseEvent) => {
      const t = e.target as Node
      if (el.current?.contains(t) || anchor.current?.contains(t)) return
      if ((t as Element).closest?.('.pb-dim')) return
      onClose()
    }
    document.addEventListener('mousedown', down)
    return () => document.removeEventListener('mousedown', down)
  }, [anchor, onClose])

  // the active row kept in view
  useEffect(() => {
    listEl.current?.querySelector<HTMLElement>(`[data-i="${act}"]`)?.scrollIntoView?.({ block: 'nearest' })
  }, [act])

  const pin = (p: Prompt) => {
    const next = !p.pinned
    writes
      .pin(p.id, next)
      .then(() => {
        promptEvent('prompt_pinned', { pinned: next })
        // the prototype's words
        toast(next ? 'Pinned to the top.' : 'Unpinned.')
      })
      .catch((e) => toast.error(failureMessage(e, next ? 'The prompt could not be pinned.' : 'The prompt could not be unpinned.')))
  }

  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!rows.length) return
      const n = rows.length
      setAct((a) => (a + (e.key === 'ArrowDown' ? 1 : n - 1)) % n)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const p = rows[act]
      if (p) onUse(p)
    } else if (e.key === 'Escape') {
      // Escape steps back before it closes: a search is cleared first
      e.preventDefault()
      e.stopPropagation()
      if (q) setQ('')
      else {
        onClose()
        anchor.current?.focus()
      }
    }
  }

  const searched = !!asked.trim()
  let body: React.ReactNode
  if (lib.loading) body = <RingNote label="Loading…" />
  else if (lib.error && refusal !== 'NOT_ALLOWED')
    body = (
      <div className="prl-state" role="alert">
        <span>{failureMessage(lib.error, 'Your prompts could not be loaded.')}</span>
        <button type="button" className="prl-link" onClick={lib.refetch}>
          Try again
        </button>
      </div>
    )
  else if (!rows.length)
    body = (
      <div className="prl-state">
        {searched ? `No prompt matches “${asked.trim()}”.` : 'No prompts yet. Keep a prompt you use often, and it waits here.'}
      </div>
    )
  else
    body = (
      <div className={`prl-list${lib.searching ? ' is-searching' : ''}`} ref={listEl} role="listbox" id={`${id}-list`} aria-label="Prompts">
        {rows.map((p, i) => (
          <PromptRow
            key={p.id}
            p={p}
            i={i}
            id={`${id}-${i}`}
            active={i === act}
            divider={i === lib.pinned.length && lib.pinned.length > 0}
            onHover={() => setAct(i)}
            onUse={() => onUse(p)}
            onEdit={() => onEdit(p)}
            onDelete={() => onDelete(p)}
            onPin={() => pin(p)}
          />
        ))}
        {lib.rest.length > 0 && <MoreWhenSeen onSeen={lib.more} />}
      </div>
    )

  return createPortal(
    <div className="prl" ref={el} role="dialog" aria-label="Prompt library" onKeyDown={keys} onClick={(e) => e.stopPropagation()}>
      <div className="prl-find">
        <GI k="search" />
        <input
          className="prl-q"
          type="search"
          // the hand lands in the search
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus
          placeholder="Search prompts"
          aria-label="Search prompts"
          aria-controls={`${id}-list`}
          aria-activedescendant={rows.length ? `${id}-${act}` : undefined}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      {body}
      <div className="prl-foot">
        <button type="button" className="prl-link" onClick={onNew}>
          New prompt
        </button>
      </div>
    </div>,
    document.querySelector('.cv-app') ?? document.body,
  )
}

/** Exported so a dom test can draw one row and read the pin it shows (LB-1754). */
export function PromptRow({
  p,
  i,
  id,
  active,
  divider,
  onHover,
  onUse,
  onEdit,
  onDelete,
  onPin,
}: {
  p: Prompt
  i: number
  id: string
  active: boolean
  divider: boolean
  onHover: () => void
  onUse: () => void
  onEdit: () => void
  onDelete: () => void
  onPin: () => void
}) {
  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation()
    fn()
  }
  return (
    <>
      {divider && <div className="prl-rule" role="separator" />}
      <div
        id={id}
        data-i={i}
        role="option"
        aria-selected={active}
        className={`prl-row${active ? ' act' : ''}${p.pinned ? ' is-pinned' : ''}`}
        onMouseMove={() => !active && onHover()}
        onMouseDown={(e) => e.preventDefault()}
        onClick={onUse}
      >
        <PromptMark />
        <TruncatedText className="prl-name" text={p.name || p.body} side="right" />
        <span className="prl-acts">
          {p.canEdit && (
            <button type="button" className="prl-act" aria-label={`Edit ${p.name}`} title="Edit" onClick={stop(onEdit)}>
              <GI k="edit" />
            </button>
          )}
          {p.canDelete && (
            <button type="button" className="prl-act" aria-label={`Delete ${p.name}`} title="Delete" onClick={stop(onDelete)}>
              <GI k="bin" />
            </button>
          )}
          <button
            type="button"
            className={`prl-act${p.pinned ? ' is-on' : ''}`}
            aria-label={p.pinned ? `Unpin ${p.name}` : `Pin ${p.name}`}
            aria-pressed={p.pinned}
            title={p.pinned ? 'Unpin' : 'Pin'}
            onClick={stop(onPin)}
          >
            <GI k="pin" />
          </button>
        </span>
      </div>
    </>
  )
}

/** Asks for the next page once the list's foot scrolls into view. */
function MoreWhenSeen({ onSeen }: { onSeen: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((es) => es.some((x) => x.isIntersecting) && onSeen())
    io.observe(el)
    return () => io.disconnect()
  }, [onSeen])
  return <div ref={ref} className="prl-more" aria-hidden="true" />
}

/** A prompt's mark in the list: a card with a quote, as the prototype's prompt rows wear it. */
function PromptMark() {
  const g = `prl-g${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg className="prl-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#f1f1ef" />
        </linearGradient>
      </defs>
      <rect x="3.4" y="3.2" width="17.2" height="17.6" rx="2.6" fill={`url(#${g})`} stroke="rgba(24,24,24,.32)" strokeWidth=".8" />
      <g transform="translate(-3.6 -3.4) scale(1.55)">
        <path
          d="M7.2 11.6c-.9 0-1.5-.6-1.5-1.5 0-1.5 1-2.7 2.5-3.1l.3.7c-.8.3-1.2.8-1.3 1.4.9 0 1.5.6 1.5 1.3 0 .7-.6 1.2-1.5 1.2Zm4 0c-.9 0-1.5-.6-1.5-1.5 0-1.5 1-2.7 2.5-3.1l.3.7c-.8.3-1.2.8-1.3 1.4.9 0 1.5.6 1.5 1.3 0 .7-.6 1.2-1.5 1.2Z"
          fill="#5d6b80"
        />
      </g>
      <path d="M6.4 16.6h11.2" stroke="#bdbdbd" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}
