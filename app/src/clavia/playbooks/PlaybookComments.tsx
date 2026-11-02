// Comments on a playbook (LB-267), in Clavia's look (proto:src/artifacts.js `commentLayer`) with
// ChargePoint UAT's behaviour (dec.2026-11-02.playbook-comments-follow-chargepoint):
//
//   * THE BUTTON is the prototype's comment button (`xp-comment`, a bubble with a plus). Pressed,
//     the sheet takes a click: a clause, or the playbook's name or description, opens "What should
//     change?" there, with Add comment and Send to Assistant, as the prototype's popover has them.
//     Send to Assistant is the owner's alone (only the owner may chat on a playbook).
//   * THE PIN is the prototype's: the face of who left it, on the clause it was left on.
//   * THE LIST is the chat's Comments panel (`cc-panel`), since the prototype has none and a
//     comment has to be read, answered and resolved somewhere: ChargePoint's Open (the default),
//     Resolved and Mine; replies; Resolve for anyone who may comment, no reopen; Edit and Delete
//     on your own words only.
//   * every thread shows on the latest, "Left on version N" when left on another; an older version
//     takes no comments; a thread whose clause or words are gone stays, "The spot this was left on
//     has changed"; no mentions.
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'

import { Face } from '@/clavia/shared/Face'
import { chatAge } from '@/clavia/history/chatAge'
import { failureMessage, personName, usePeople, type People } from '@/data'
import {
  filterThreads,
  spotChanged,
  usePlaybookCommentActions,
  type PlaybookComment,
  type PlaybookCommentFilter,
  type PlaybookCommentsRead,
} from '@/data/playbookComments'

/** One clause as comments need it: its key on the sheet, its record id, its words now. */
export interface CommentClause {
  key: string
  recordId?: string
  title: string
  text: string
}

const MAX = 10_000

const BUBBLE = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.4a7.9 7.9 0 0 1-8.5 7.9c-.9 0-1.8-.1-2.6-.4l-4.9 1.6 1.6-4.1a7.6 7.6 0 0 1-1.6-4.7 7.9 7.9 0 0 1 8.5-7.9 8 8 0 0 1 7.5 7.6z" />
    <path d="M12 8.9v4.6M9.7 11.2h4.6" />
  </svg>
)
const close = (size: number) => (
  <svg className="ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

/** The header's "Comment on something" button. */
export function PlaybookCommentButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      className="icon-btn icon-btn-canvas xp-comment"
      type="button"
      aria-pressed={on}
      aria-label="Comment on something"
      title="Comment on something"
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
    >
      {BUBBLE}
    </button>
  )
}

/** what a click can be about: a clause, or the playbook's own name and description */
const ANCHOR = '.pbv-cl, .pbv-title, .pbv-desc'

interface Open {
  /** the clause's key on the sheet, or null for the playbook as a whole */
  clauseKey: string | null
  x: number
  y: number
}

/**
 * While `on`, a click on a clause (or the name or description) opens "What should change?" there.
 * Listens on the sheet's shell in the capture phase, so the click picks a place instead of editing.
 */
export function PlaybookCommentLayer({
  shell,
  on,
  clauses,
  canSend,
  onAdd,
  onSend,
  onDone,
}: {
  shell: RefObject<HTMLElement | null>
  on: boolean
  clauses: CommentClause[]
  /** Send to Assistant: the owner's alone */
  canSend: boolean
  onAdd: (text: string, clause: CommentClause | null) => Promise<boolean>
  onSend: (brief: string) => void
  onDone: () => void
}) {
  const [open, setOpen] = useState<Open | null>(null)
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)
  const box = useRef<HTMLTextAreaElement>(null)
  const pop = useRef<HTMLDivElement>(null)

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
      setOpen({ clauseKey: anchor.closest<HTMLElement>('.pbv-cl')?.dataset.id ?? null, x: e.clientX, y: e.clientY })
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
  const clause = open.clauseKey ? (clauses.find((c) => c.key === open.clauseKey) ?? null) : null
  const done = () => {
    setOpen(null)
    onDone()
  }
  const add = async () => {
    if (!words) return box.current?.focus()
    if (words.length > MAX) return toast('A comment can be at most 10,000 characters.')
    setSaving(true)
    try {
      if (await onAdd(words, clause)) done()
    } finally {
      setSaving(false)
    }
  }
  const toAssistant = () => {
    if (!words) return box.current?.focus()
    onSend(`On ${clause ? `the clause "${clause.title || 'Untitled clause'}"` : 'this playbook'}: ${words}`)
    done()
  }

  return createPortal(
    <div ref={pop} className="cmt-pop" role="dialog" aria-label="Comment">
      <div className="cmt-head">
        <span className="cmt-t">What should change?</span>
        <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" onClick={done}>
          {close(14)}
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
          if (e.key === 'Escape') done()
        }}
      />
      <div className="cmt-acts">
        <button className={`btn${canSend ? '' : ' btn--primary'}`} type="button" disabled={saving} onClick={() => void add()}>
          Add comment
        </button>
        {canSend && (
          <button className="btn btn--primary" type="button" disabled={saving} onClick={toAssistant}>
            Send to Assistant
          </button>
        )}
      </div>
    </div>,
    // inside the app's root, where Clavia's tokens are (scoped to .cv-app)
    document.querySelector('.cv-app') ?? document.body,
  )
}

const FILTERS: { key: PlaybookCommentFilter; label: string }[] = [
  { key: 'open', label: 'Open' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'mine', label: 'Mine' },
]

const nameOf = (people: People, userId: string | undefined, stored: string | undefined) => personName(people, userId, stored) ?? 'Unknown user'

type Act = { label: string; run: () => void }

/** One message: the chat's Comments row, with its few actions as words, as its Delete is. */
function Message({
  people,
  me,
  userId,
  stored,
  at,
  edited,
  text,
  acts,
  onEdit,
}: {
  people: People
  me: string | undefined
  userId?: string
  stored?: string
  at?: number
  edited?: boolean
  text: string
  acts: Act[]
  /** given only to the author: Edit is offered */
  onEdit?: (text: string) => Promise<boolean>
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(text)
  const name = nameOf(people, userId, stored)
  const you = !!me && !!userId && String(userId) === me
  const all: Act[] = [...(onEdit ? [{ label: 'Edit', run: () => (setDraft(text), setEditing(true)) }] : []), ...acts]
  return (
    <div className="cc-item">
      <Face name={name} className="cc-av" />
      <div className="cc-main">
        <div className="cc-meta">
          <span className="cc-author">{you ? `${name} (You)` : name}</span>
          {at ? <span className="cc-time">{chatAge(at)}</span> : null}
          {edited ? <span className="cc-time">edited</span> : null}
          {!editing && all.length > 0 && (
            <span className="pbc-acts">
              {all.map((a) => (
                <button key={a.label} className="cc-del" type="button" onClick={a.run}>
                  {a.label}
                </button>
              ))}
            </span>
          )}
        </div>
        {editing && onEdit ? (
          <form
            className="pbc-edit"
            onSubmit={(e) => {
              e.preventDefault()
              const t = draft.trim()
              if (!t || t.length > MAX) return
              void onEdit(t).then((ok) => ok && setEditing(false))
            }}
          >
            <textarea className="cc-input" rows={2} value={draft} autoFocus aria-label="Edit comment" onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setEditing(false)} />
            <span className="pbc-edit-a">
              <button className="btn" type="button" onClick={() => setEditing(false)}>
                Cancel
              </button>
              <button className="btn btn--primary" type="submit" disabled={!draft.trim()}>
                Save
              </button>
            </span>
          </form>
        ) : (
          <p className="cc-text">{text}</p>
        )}
      </div>
    </div>
  )
}

/**
 * The list: the chat's Comments panel, on the page's right edge, with ChargePoint's filters. The
 * box at its foot leaves a comment on the playbook as a whole; a clause takes one from the sheet.
 */
export function PlaybookCommentsPanel({
  playbookId,
  comments,
  clauses,
  canComment,
  isOwner,
  focus,
  onJump,
  onSendToClavia,
  onClose,
}: {
  /** the OBJ_lb_playbook record id */
  playbookId: string
  /** the threads, read ONCE by the canvas and handed down (a second read here froze the page) */
  comments: PlaybookCommentsRead
  clauses: CommentClause[]
  /** false on an older version: threads read, nothing is written */
  canComment: boolean
  isOwner: boolean
  /** a thread to bring into view: its pin was clicked */
  focus: string | null
  onJump: (clauseKey: string) => void
  onSendToClavia: (brief: string) => void
  onClose: () => void
}) {
  const people = usePeople()
  const me = people.me.userId != null ? String(people.me.userId) : undefined
  const { threads, currentVersion, loading, error, available } = comments
  const act = usePlaybookCommentActions(playbookId)
  const [filter, setFilter] = useState<PlaybookCommentFilter>('open')
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [reply, setReply] = useState('')
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)

  const byRecord = useMemo(() => new Map(clauses.filter((c) => c.recordId).map((c) => [c.recordId!, c])), [clauses])
  const clauseText = useMemo(() => new Map([...byRecord].map(([id, c]) => [id, `${c.title}\n${c.text}`])), [byRecord])
  const shown = useMemo(() => filterThreads(threads, filter, me), [threads, filter, me])
  const counts = useMemo(
    () => ({ open: filterThreads(threads, 'open', me).length, resolved: filterThreads(threads, 'resolved', me).length, mine: filterThreads(threads, 'mine', me).length }),
    [threads, me],
  )

  // a pin was clicked: show its thread, whichever filter it is under
  useEffect(() => {
    if (!focus) return
    const t = threads.find((x) => x.id === focus)
    if (t) setFilter(t.status === 'resolved' ? 'resolved' : 'open')
    requestAnimationFrame(() => document.querySelector(`[data-thread="${CSS.escape(focus)}"]`)?.scrollIntoView({ block: 'nearest' }))
  }, [focus, threads])

  const attempt = async (run: () => Promise<void>, fallback: string) => {
    try {
      await run()
      return true
    } catch (e) {
      toast(failureMessage(e, fallback))
      return false
    }
  }
  const mine = (userId: string | undefined) => !!me && !!userId && String(userId) === me

  const brief = (t: PlaybookComment) => {
    const on = t.clause ? `On the clause "${t.clause}"` : 'On this playbook'
    const said = [`${nameOf(people, t.who_user_id, t.who_label)}: ${t.text}`, ...t.replies.map((r) => `${nameOf(people, r.who_user_id, r.who_label)}: ${r.text}`)].join('\n')
    return `${on}, this comment was left:\n\n${said}\n\nPlease update the playbook to address it.`
  }

  const send = async () => {
    const t = text.trim()
    if (!t || t.length > MAX || busy) return
    setBusy(true)
    if (await attempt(() => act.add(t), 'The comment was not saved.')) {
      setText('')
      setFilter('open')
    }
    setBusy(false)
  }

  let list
  if (!available) list = <p className="cc-state">Comments are not available yet.</p>
  else if (error) list = <p className="cc-state">{failureMessage(error, 'Something went wrong')}</p>
  else if (loading) list = <p className="cc-state" role="status">Loading…</p>
  else if (!shown.length)
    list = (
      <div className="cc-empty">
        <p className="cc-empty-title">{filter === 'resolved' ? 'No resolved comments' : filter === 'mine' ? 'No comments of yours' : 'No comments yet'}</p>
        <p className="cc-empty-sub">{canComment ? 'Press the comment button, then click a clause to leave one there.' : 'Comments are on the latest version.'}</p>
      </div>
    )
  else
    list = (
      <ol className="cc-list">
        {shown.map((t) => {
          const clause = t.clause_id ? byRecord.get(t.clause_id) : undefined
          const moved = spotChanged(t, clauseText)
          const resolved = t.status === 'resolved'
          const otherVersion = t.version != null && currentVersion != null && t.version !== currentVersion
          return (
            <li key={t.id} className={`pbc-thread${resolved ? ' is-resolved' : ''}${focus === t.id ? ' is-focus' : ''}`} data-thread={t.id}>
              {(t.clause || moved || otherVersion || resolved) && (
                <div className="pbc-ctx">
                  {t.clause &&
                    (clause && !moved ? (
                      <button className="pbc-pin" type="button" onClick={() => onJump(clause.key)}>
                        {clause.title || t.clause}
                      </button>
                    ) : (
                      <span className="pbc-pin is-off">{t.clause}</span>
                    ))}
                  {moved && <span className="pbc-tag">The spot this was left on has changed</span>}
                  {otherVersion && <span className="pbc-tag">Left on version {t.version}</span>}
                  {resolved && <span className="pbc-tag">Resolved</span>}
                </div>
              )}
              <Message
                people={people}
                me={me}
                userId={t.who_user_id}
                stored={t.who_label}
                at={t.at}
                edited={!!t.edited_at}
                text={t.text}
                onEdit={canComment && mine(t.who_user_id) ? (x) => attempt(() => act.edit(t.id, x), 'The comment was not changed.') : undefined}
                acts={[
                  ...(canComment && isOwner && !resolved ? [{ label: 'Send to Assistant', run: () => onSendToClavia(brief(t)) }] : []),
                  ...(canComment && !resolved ? [{ label: 'Resolve', run: () => void attempt(() => act.resolve(t.id), 'The thread was not resolved.') }] : []),
                  ...(canComment && mine(t.who_user_id) ? [{ label: 'Delete', run: () => void attempt(() => act.remove(t.id), 'The comment was not deleted.') }] : []),
                ]}
              />
              {t.replies.map((r) => (
                <div key={r.id} className="pbc-reply">
                  <Message
                    people={people}
                    me={me}
                    userId={r.who_user_id}
                    stored={r.who_label}
                    at={r.at}
                    edited={r.edited}
                    text={r.text}
                    onEdit={canComment && mine(r.who_user_id) ? (x) => attempt(() => act.editReply(t.id, r.id, x), 'The reply was not changed.') : undefined}
                    acts={canComment && mine(r.who_user_id) ? [{ label: 'Delete', run: () => void attempt(() => act.removeReply(t.id, r.id), 'The reply was not deleted.') }] : []}
                  />
                </div>
              ))}
              {canComment &&
                (replyTo === t.id ? (
                  <form
                    className="pbc-reply pbc-edit"
                    onSubmit={(e) => {
                      e.preventDefault()
                      const x = reply.trim()
                      if (!x || x.length > MAX) return
                      void attempt(() => act.reply(t.id, x), 'The reply was not saved.').then((ok) => {
                        if (!ok) return
                        setReply('')
                        setReplyTo(null)
                      })
                    }}
                  >
                    <textarea className="cc-input" rows={2} value={reply} autoFocus placeholder="Reply" aria-label="Reply" onChange={(e) => setReply(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setReplyTo(null)} />
                    <span className="pbc-edit-a">
                      <button className="btn" type="button" onClick={() => setReplyTo(null)}>
                        Cancel
                      </button>
                      <button className="btn btn--primary" type="submit" disabled={!reply.trim()}>
                        Reply
                      </button>
                    </span>
                  </form>
                ) : (
                  <button
                    className="cc-del pbc-reply-btn"
                    type="button"
                    onClick={() => {
                      setReply('')
                      setReplyTo(t.id)
                    }}
                  >
                    Reply
                  </button>
                ))}
            </li>
          )
        })}
      </ol>
    )

  return createPortal(
    <aside className="cv-app cc-panel" aria-label="Comments">
      <header className="cc-head">
        <span className="cc-title">Comments</span>
        <button className="icon-btn icon-btn-canvas cc-x" type="button" aria-label="Close" onClick={onClose}>
          {close(16)}
        </button>
      </header>
      <div className="pbc-filters" role="tablist" aria-label="Show">
        {FILTERS.map((f) => (
          <button key={f.key} type="button" role="tab" aria-selected={filter === f.key} className={`pbc-filter${filter === f.key ? ' is-on' : ''}`} onClick={() => setFilter(f.key)}>
            {f.label}
            <span className="pbc-n">{counts[f.key]}</span>
          </button>
        ))}
      </div>
      <div className="cc-body">{list}</div>
      {canComment && available && (
        <form
          className="cc-compose"
          onSubmit={(e) => {
            e.preventDefault()
            void send()
          }}
        >
          <textarea
            className="cc-input"
            value={text}
            rows={2}
            placeholder="Add comments"
            aria-label="Add comments"
            disabled={busy}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void send()
              }
            }}
          />
          <button className="btn btn--primary cc-send" type="submit" disabled={busy || !text.trim()}>
            Comment
          </button>
        </form>
      )}
    </aside>,
    document.body,
  )
}
