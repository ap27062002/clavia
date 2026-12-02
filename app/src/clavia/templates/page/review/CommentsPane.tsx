// Area D — the Comments pane on the right: + Comment, the Comment button on selected words, All / Open /
// Resolved tabs with counts, threads with replies, Resolve / Reopen / Delete thread (feat.template-review.scope.comments).
// Book: legal-template-comment/ (00-about, add, reply, resolve, reopen, delete). API: api/review.ts for a template only
// the store holds, api/reviewServer.ts (Legal Template | Comments) for one the server read (LB-1548): threadSource.ts.
// The words selected in the wording come from area C's editor through usePage().selection.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import type { TemplateCommentThread } from '@/clavia/data/templates'
import { MoreDots } from '@/clavia/icons'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { Face } from '@/clavia/shared/Face'
import { RingWords } from '@/clavia/shared/Ring'
import { newClientId, orderThreads, THREAD_CHANGED_WORDS } from '@/clavia/templates/api/review'
import { usePage } from '@/clavia/templates/page/context'
import { blockEl, light, rangeIn, sayError, undoToast, useCommentsToggle, whenFull, whenShort } from '@/clavia/templates/page/review/reviewUi'
import { useServerThreads, useStoreThreads, type ThreadSource } from '@/clavia/templates/page/review/threadSource'
import '@/clavia/templates/page/review/review.css'

type Filter = 'all' | 'open' | 'resolved'
type Quote = NonNullable<TemplateCommentThread['quote']>

const ICO = (d: string, w = 14) => (
  <svg viewBox="0 0 24 24" width={w} height={w} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)
const SEND_IC = ICO('M12 19V5M5.5 11.5 12 5l6.5 6.5')
const X_IC = ICO('M6 6l12 12M18 6 6 18', 13)
const SELC_IC = ICO('M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-6.5L8 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z')
const EMPTY_IC = ICO('M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z', 18)
const PLUS_IC = ICO('M12 6v12M6 12h12', 13)
const CLOSE_IC = ICO('M6 6l12 12M18 6 6 18', 14)
/* a resolved thread's mark, the green tick of the prototype's comments (modules-work.js MX_ST_MARK.closed) */
const RESOLVED_MARK = (
  <span className="wd-st wd-tag wd-tag--ic is-closed" title="Resolved" aria-label="Resolved" role="img">
    <span className="rqp-st-ic is-closed">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 12.5 4 4 8-9" />
      </svg>
    </span>
  </span>
)

/**
 * A box that sends on Enter and starts a line on Shift+Enter; its send is off while it holds only spaces
 * (legal-template-comment.add.r.an-empty-comment-is-not-sent). The words stay in it until the server
 * says they were saved (r.a-lost-answer: a failed send keeps them).
 */
function Composer({
  placeholder,
  value,
  onValue,
  onSend,
  onEscape,
  autoFocus,
  label,
}: {
  placeholder: string
  value: string
  onValue: (v: string) => void
  onSend: (text: string) => Promise<boolean>
  onEscape?: () => void
  autoFocus?: boolean
  label: string
}) {
  const [busy, setBusy] = useState(false)
  const box = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (autoFocus) box.current?.focus()
  }, [autoFocus])
  // the box grows with what is typed, up to 160px, as the prototype's composer does
  useLayoutEffect(() => {
    const ta = box.current
    if (!ta) return
    ta.style.height = ''
    if (!value) return
    ta.style.height = 'auto'
    if (ta.scrollHeight) ta.style.height = `${Math.min(ta.scrollHeight + 2, 160)}px`
  }, [value])
  const send = async () => {
    if (!value.trim() || busy) return
    setBusy(true)
    const ok = await onSend(value)
    setBusy(false)
    if (ok) onValue('')
  }
  return (
    <div className="wd-reply-box" onClick={(e) => e.target === e.currentTarget && box.current?.focus()}>
      <textarea
        ref={box}
        className="wd-in"
        rows={1}
        placeholder={placeholder}
        aria-label={label}
        value={value}
        onChange={(e) => onValue(e.target.value)}
        onKeyDown={(e) => {
          e.stopPropagation()
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            void send()
          } else if (e.key === 'Escape') onEscape?.()
        }}
      />
      <div className="wd-reply-bar">
        <button className="wd-send" type="button" aria-label="Send" title="Send" disabled={!value.trim() || busy} onClick={() => void send()}>
          {SEND_IC}
        </button>
      </div>
    </div>
  )
}

/** The Comment button over words selected in the wording (legal-template-comment.add.r.a-comment-on-selected-words). */
function SelectionComment({ onComment, reads }: { onComment: (q: Quote) => void; reads: boolean }) {
  const { selection, setSelection, can, viewing } = usePage()
  const [at, setAt] = useState<{ top: number; left: number } | null>(null)
  // no Comment on an older version's words (legal-template-comment.add.r.comments-on-an-older-version)
  const offered = !!selection?.text.trim() && can('comment') && reads && !viewing
  useLayoutEffect(() => {
    if (!offered) return setAt(null)
    const s = getSelection()
    const r = s?.rangeCount ? s.getRangeAt(0).getBoundingClientRect() : null
    if (!r || (!r.width && !r.height)) return setAt(null)
    setAt({ top: Math.max(8, r.top - 38), left: Math.min(innerWidth - 120, Math.max(8, r.left + r.width / 2 - 48)) })
  }, [offered, selection])
  if (!offered || !at || !selection) return null
  return (
    <button
      className="rqp-selc is-tpl"
      type="button"
      style={{ top: at.top, left: at.left }}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => {
        onComment({ blockId: selection.blockId, text: selection.text.replace(/\s+/g, ' ').trim(), start: selection.start })
        getSelection()?.removeAllRanges()
        setSelection(null)
      }}
    >
      <span>{SELC_IC}</span>
      Comment
    </button>
  )
}

/** The pane on the template's threads: the server's for a template it read (LB-1548), else the store's. */
export default function CommentsPane() {
  const { serverRead } = usePage()
  return serverRead ? <ServerCommentsPane /> : <StoreCommentsPane />
}
function ServerCommentsPane() {
  return <Pane source={useServerThreads({ readOnOpen: true })} />
}
function StoreCommentsPane() {
  return <Pane source={useStoreThreads()} />
}

function Pane({ source }: { source: ThreadSource }) {
  const { t, can, commentsOpen, sheet } = usePage()
  const toggle = useCommentsToggle()
  const { reads, me, nameOf } = source
  const mayWrite = reads && can('comment')
  const threads = useMemo(() => orderThreads(source.threads, t.blocks), [source.threads, t.blocks])
  const [filter, setFilter] = useState<Filter>('all')
  const [focus, setFocus] = useState<string | null>(null)
  const [draft, setDraft] = useState<{ quote?: Quote; text: string } | null>(null)
  const [replies, setReplies] = useState<Record<string, string>>({})
  const [menu, setMenu] = useState<{ anchor: HTMLElement; c: TemplateCommentThread } | null>(null)
  const [deleting, setDeleting] = useState<TemplateCommentThread | null>(null)
  const name = (id: string) => (id && id === me ? 'You' : nameOf(id))

  /* the focused thread's words are lit and brought into view (r.a-thread-highlights-its-words);
     words changed away light nothing (r.a-thread-outlives-its-words) */
  const focused = threads.find((c) => c.id === focus)
  const lastScrolled = useRef<string | null>(null)
  useEffect(() => {
    if (!commentsOpen || !focused?.quote) {
      light('tpl-wc', [])
      return
    }
    const el = blockEl(sheet.current, focused.quote.blockId)
    const r = el ? rangeIn(el, focused.quote.text, focused.quote.start) : null
    light('tpl-wc', r ? [r] : [])
    if (r && lastScrolled.current !== focused.id) {
      lastScrolled.current = focused.id
      ;(el as HTMLElement).scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  })
  useEffect(() => {
    if (!commentsOpen || !draft?.quote) {
      light('tpl-draft', [])
      return
    }
    const el = blockEl(sheet.current, draft.quote.blockId)
    const r = el ? rangeIn(el, draft.quote.text, draft.quote.start) : null
    light('tpl-draft', r ? [r] : [])
  })
  useEffect(
    () => () => {
      light('tpl-wc', [])
      light('tpl-draft', [])
    },
    [],
  )

  const open = (id: string) => {
    setFocus((f) => (f === id ? null : id))
    lastScrolled.current = null
  }
  const startComment = (quote?: Quote) => {
    setDraft({ quote, text: '' })
    setFilter('all')
    toggle(true)
  }

  /* one client id per words sent, kept after "not sent" so a second press of the same words makes no copy
     (legal-template-comment.add.r.a-lost-answer) */
  const pendingIds = useRef(new Map<string, { text: string; id: string }>())
  const clientIdFor = (key: string, text: string) => {
    const was = pendingIds.current.get(key)
    if (was && was.text === text) return was.id
    const id = newClientId()
    pendingIds.current.set(key, { text, id })
    return id
  }
  const send = async (text: string) => {
    try {
      const id = await source.add(text, draft?.quote, clientIdFor('new', text))
      pendingIds.current.delete('new')
      setDraft(null)
      if (id) setFocus(id)
      toast('Comment added')
      return true
    } catch (e) {
      sayError(e, 'The comment was not sent. Try again.')
      return false
    }
  }
  const reply = async (c: TemplateCommentThread, text: string) => {
    try {
      const done = await source.reply(c, text, clientIdFor(c.id, text))
      pendingIds.current.delete(c.id)
      // r.two-people-on-one-thread: resolved a moment before, the reply still joined it; say the thread changed
      if (done.changed) toast(THREAD_CHANGED_WORDS)
      return true
    } catch (e) {
      sayError(e, 'The reply was not sent. Try again.')
      return false
    }
  }
  /* one change at a time per thread: a second press while the first is going sends nothing */
  const going = useRef(new Set<string>())
  const once = async (id: string, run: () => Promise<void>) => {
    if (going.current.has(id)) return
    going.current.add(id)
    try {
      await run()
    } finally {
      going.current.delete(id)
    }
  }
  /** an Undo pressed twice sends once */
  const undoOnce = (undo: () => Promise<void>) => {
    let sent = false
    return () => (sent ? Promise.resolve() : ((sent = true), undo()))
  }
  const setStatus = (c: TemplateCommentThread, to: 'open' | 'resolved') =>
    once(c.id, async () => {
      try {
        const ch = await source.setStatus(c, to)
        // PM: the words for "someone changed this thread a moment before" (legal-template-comment.reply.r.two-people-on-one-thread)
        if (!ch.changed || !ch.undo) return void toast(THREAD_CHANGED_WORDS)
        if (to === 'resolved' && focus === c.id) setFocus(null)
        undoToast(to === 'resolved' ? 'Thread resolved' : 'Thread reopened', undoOnce(ch.undo))
      } catch (e) {
        sayError(e)
      }
    })
  const remove = (c: TemplateCommentThread) =>
    once(c.id, async () => {
      try {
        const undo = await source.remove(c)
        if (focus === c.id) setFocus(null)
        undoToast('Thread deleted', undoOnce(undo))
      } catch (e) {
        sayError(e)
      }
    })

  const menuItems = (c: TemplateCommentThread): MenuEntry[] => {
    const items: MenuEntry[] = []
    if (source.mayResolve(c))
      items.push(c.status === 'resolved' ? { label: 'Reopen thread', icon: 'retry', run: () => void setStatus(c, 'open') } : { label: 'Resolve thread', icon: 'use', run: () => void setStatus(c, 'resolved') })
    if (source.mayDelete(c)) items.push({ label: 'Delete thread', icon: 'trash', danger: true, run: () => setDeleting(c) })
    return items
  }

  const quoteLine = (q: Quote | undefined) => {
    if (!q) return null
    const gone = !t.blocks.some((b) => b.id === q.blockId && ('h' in b ? b.h : b.p).includes(q.text))
    return (
      <div className={`tpl-cp-quote${gone ? ' is-gone' : ''}`} title={q.text}>
        {q.text}
      </div>
    )
  }

  const onCard = useThreadLines(focused?.replies.length ?? 0, focused?.status)

  const card = (c: TemplateCommentThread) => {
    const on = c.id === focus
    const items = menuItems(c)
    const head = (
      <div className={`wd-top${c.authorId === me ? ' is-own' : ''}`}>
        <Face name={nameOf(c.authorId)} className="pb-av wd-av" />
        <div className="wd-mh">
          <b>{name(c.authorId)}</b>
          <span className="wd-when" title={whenFull(c.at)}>
            {whenShort(c.at)}
          </span>
        </div>
        <span className="pb-grow" />
        {items.length ? (
          <button
            className="wd-dots"
            type="button"
            aria-label="More actions"
            title="More Actions"
            aria-haspopup="menu"
            onClick={(e) => {
              e.stopPropagation()
              setMenu({ anchor: e.currentTarget, c })
            }}
          >
            <MoreDots />
          </button>
        ) : null}
        {c.status === 'resolved' ? RESOLVED_MARK : null}
      </div>
    )
    if (!on)
      return (
        <div
          key={c.id}
          className={`wd-card is-${c.status === 'resolved' ? 'closed' : 'open'}`}
          data-cid={c.id}
          role="button"
          tabIndex={0}
          onClick={() => open(c.id)}
          onKeyDown={(e) => e.key === 'Enter' && e.target === e.currentTarget && open(c.id)}
        >
          {head}
          {quoteLine(c.quote)}
          <div className="wd-t">{c.text}</div>
          {c.replies.length ? <div className="wd-ctx">{c.replies.length === 1 ? '1 reply' : `${c.replies.length} replies`}</div> : null}
        </div>
      )
    // r.a-resolved-thread-takes-no-reply: no Reply box until it is reopened
    const mayReply = mayWrite && c.status === 'open'
    return (
      <div
        key={c.id}
        ref={onCard}
        className={`wd-card is-on is-${c.status === 'resolved' ? 'closed' : 'open'}`}
        data-cid={c.id}
        onClick={(e) => e.target === e.currentTarget && open(c.id)}
      >
        {head}
        {quoteLine(c.quote)}
        <div className="wd-t">{c.text}</div>
        <div className="wd-thread">
          {c.replies.map((r) => (
            <div key={r.id} className={`wd-msg is-reply${r.authorId === me ? ' is-own' : ''}`}>
              <Face name={nameOf(r.authorId)} className="pb-av wd-av" />
              <div className="wd-mb">
                <div className="wd-mh">
                  <b>{name(r.authorId)}</b>
                  <span className="wd-when" title={whenFull(r.at)}>
                    {whenShort(r.at)}
                  </span>
                </div>
                <div className="wd-mt">{r.text}</div>
              </div>
            </div>
          ))}
          {mayReply ? (
            <div className="wd-msg is-reply wd-reply">
              <Face name={nameOf(me)} className="pb-av wd-av" />
              <div className="wd-reply-col">
                <Composer
                  label="Reply"
                  placeholder="Reply"
                  value={replies[c.id] ?? ''}
                  onValue={(v) => setReplies((m) => ({ ...m, [c.id]: v }))}
                  onSend={(text) => reply(c, text)}
                  onEscape={() => setFocus(null)}
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    )
  }

  const draftCard = draft ? (
    <div className="wd-card is-on is-draft">
      <div className="wd-top">
        <Face name={nameOf(me)} className="pb-av wd-av" />
        <div className="wd-mh">
          <b>You</b>
        </div>
        <span className="pb-grow" />
        <button className="wd-dots wd-draft-x" type="button" aria-label="Discard" title="Discard" onClick={() => setDraft(null)}>
          {X_IC}
        </button>
      </div>
      {quoteLine(draft.quote)}
      <div className="wd-draft-box">
        <Composer label="Comment" placeholder="Comment" value={draft.text} onValue={(v) => setDraft((d) => (d ? { ...d, text: v } : d))} onSend={send} onEscape={() => setDraft(null)} autoFocus />
      </div>
    </div>
  ) : null

  const counts = { all: threads.length, open: threads.filter((c) => c.status === 'open').length, resolved: threads.filter((c) => c.status === 'resolved').length }
  const shown = threads.filter((c) => filter === 'all' || c.status === filter)
  const TABS: [Filter, string][] = [
    ['all', 'All'],
    ['open', 'Open'],
    ['resolved', 'Resolved'],
  ]

  return (
    <>
      {mayWrite && <SelectionComment onComment={startComment} reads={reads} />}
      {commentsOpen && (
        <aside className="rqp-cpanel tpl-cpanel mx-tpl-comments" aria-label="Comments">
          <div className="tpl-cp-in">
          <div className="rqp-cp-head">
            <b>Comments</b>
            <span className="pb-grow" />
            {mayWrite && (
              <button className="rqp-cp-add" type="button" onClick={() => startComment()}>
                {PLUS_IC}
                Comment
              </button>
            )}
            <button className="pbv-icon tpl-cp-x" type="button" aria-label="Close Comments" title="Close" onClick={() => toggle(false)}>
              {CLOSE_IC}
            </button>
          </div>
          {threads.length ? (
            <div className="rqp-cp-tools">
              <div className="rqp-cp-row rqp-cp-row2">
                <div className="pb-tabs rqp-cp-stabs" role="tablist">
                  {TABS.map(([k, label]) => (
                    <button key={k} className="pb-tab" type="button" role="tab" aria-selected={filter === k} onClick={() => setFilter(k)}>
                      {label}
                      <span className="pb-tab-n">{counts[k]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          <div className="rqp-cp-list">
            {draft?.quote ? draftCard : null}
            {shown.map(card)}
            {draft && !draft.quote ? draftCard : null}
            {source.loading && !threads.length ? <RingWords label="Loading…" /> : null}
            {/* PM: the book gives the pane no error words; the server's own, else these (as Versions does) */}
            {source.failed && !threads.length ? (
              <div className="rqp-cp-empty">
                <p>{source.failed.why}</p>
                <button className="btn" type="button" onClick={source.failed.retry}>
                  Try again
                </button>
              </div>
            ) : null}
            {!threads.length && !draft && !source.loading && !source.failed ? (
              <div className="rqp-cp-empty">
                <span className="rqp-cp-empty-ic">{EMPTY_IC}</span>
                <b>No comments yet</b>
                {/* PM: what someone who may not comment sees in the empty pane (the hint asks them to comment) */}
                {mayWrite ? <p>Select any words in the template and choose Comment.</p> : null}
              </div>
            ) : null}
            {threads.length && !shown.length ? <p className="rqp-cp-none">{filter === 'open' ? 'No open threads.' : 'No resolved threads.'}</p> : null}
          </div>
          </div>
        </aside>
      )}
      {menu && <PopMenu anchor={menu.anchor} items={menuItems(menu.c)} onClose={() => setMenu(null)} />}
      {deleting && (
        <ClaviaConfirm
          title="Delete this thread?"
          lead={null}
          action="Delete"
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            const c = deleting
            setDeleting(null)
            void remove(c)
          }}
        />
      )}
    </>
  )
}

/**
 * The line that joins an open thread's comment to its replies, as on a contract's comments
 * (prototype template-chat.js `threadLines`): one trunk from the comment's face down to the last reply,
 * the last reply curving off it into its own face. Measured from the laid-out faces, again as the thread grows.
 */
function useThreadLines(replies: number, status: string | undefined): (el: HTMLDivElement | null) => void {
  const [card, setCard] = useState<HTMLDivElement | null>(null)
  useLayoutEffect(() => {
    const th = card?.querySelector<HTMLElement>(':scope > .wd-thread')
    if (!card || !th) return
    const draw = () => {
      const av = card.querySelector('.wd-top .wd-av')
      const rows = [...th.querySelectorAll<HTMLElement>(':scope > .wd-msg.is-reply')]
      if (!av || !rows.length) return
      const t = th.getBoundingClientRect()
      const a = av.getBoundingClientRect()
      rows.forEach((rw, i) => {
        const f = rw.querySelector('.wd-av')?.getBoundingClientRect()
        if (f) rw.style.setProperty('--c', `${f.top + f.height / 2 - rw.getBoundingClientRect().top}px`)
        rw.classList.toggle('no-hook', i < rows.length - 1)
      })
      const lf = rows[rows.length - 1]!.querySelector('.wd-av')?.getBoundingClientRect()
      if (!lf) return
      th.style.setProperty('--t-top', `${a.bottom + 4 - t.top}px`)
      th.style.setProperty('--t-h', `${Math.max(0, lf.top + lf.height / 2 - 10 - (a.bottom + 4))}px`)
      th.style.setProperty('--t-x', `${a.left + a.width / 2 - t.left - 0.75}px`)
    }
    draw()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(draw)
    ro.observe(th)
    return () => ro.disconnect()
  }, [card, replies, status])
  return setCard
}
