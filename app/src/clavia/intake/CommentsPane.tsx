// Comments on a request's documents, beside the document (LB-162, phase 1).
//
// ── THE ANCHOR ──
//
// A comment anchors on `documentId` + `version` + `quote`, and nothing else. The quote is
// FOUND IN THE RENDERED TEXT when the words are marked, not stored as a position — the
// prototype's own mechanism, and it needs nothing in the object that is not already there.
//
// `blockId` IS NEVER WRITTEN. The document pane manufactures its paragraphs by splitting a
// version's markdown in the browser (`readDocuments` in RequestPage) and keys them by array
// index. That index is a derived position: re-split the same text differently and it points
// at other words. Putting it in `blockId` would be a stored guarantee the data cannot keep,
// so the field is typed `never` on `LegalChangeCommentInput` and the compiler holds the line.
//
// A COMMENT STAYS ON THE VERSION IT WAS MADE ON. Nothing migrates it. A reader on another
// version sees the thread with a line naming its version, and its words are NOT marked —
// they are not on the page in front of them, and guessing at the same sentence in a newer
// draft would be an anchor the data never claimed.
//
// ── A VERSION WITH NO TEXT ──
//
// One document on this tenant is PDF-only: the pane renders "Download it to read it" and
// there is nothing to select. Such a version still takes comments — a thread on the version
// as a whole, with no quote, no highlight and no selection gesture — and that is handled
// explicitly rather than left to fall through:
//
//   * the selection button is not wired at all (`anchorable` is false), so the gesture that
//     cannot work is not armed rather than armed and silent;
//   * the empty state says to comment on the version instead of telling someone to select
//     words they cannot select;
//   * `quote` is simply not sent, so the automation stores `''` and `adaptComment` reads
//     that back as "no anchor" rather than as an anchor on the first character.
//
// ── WHAT THE AUTOMATION CANNOT DO, AND SO NEITHER CAN THIS ──
//
// `Legal Intake | Change Comment` reads `assignTo` on `op: 'add'` and `op: 'reply'` and
// nowhere else, and no op clears an assignment (both branches are guarded by
// `if (str(assignTo.userId))`). So:
//
//   * handing a thread to someone lives IN THE COMPOSER, where words are being typed anyway
//     — never on a menu of its own, which would need words it has not got;
//   * the assignee band is a LABEL, not a control;
//   * there is no Unassign. One would do nothing and report success, which is the dead-grip
//     shape this repo has already removed three of. The composer's picker says so where
//     somebody would go looking for it.
//
// NAMING A COLLEAGUE (LB-162, after LB-96). The composer offers the people on the request when
// you type an at sign, reusing `mentions.ts` whole — the same scan, the same insert, the same
// reconciliation at send time, the same highlight on the way back out. It is NOT a second
// implementation and must not become one.
//
// WHERE A TAG LANDS. `Legal Intake | Change Comment` builds a thread with `mentions: mentions` on
// `op: 'add'`, adds the new names an `op: 'edit'` sends (LB-434), and since v18 (LB-523) adds the
// names a LEGAL writer's `op: 'reply'` sends to the THREAD's mentions — a reply itself has no field
// for one, so `LegalCommentReply` and `CommentReplyRow` still have none. A Non-Legal writer's tags
// are dropped by the run, so only legal sends them (`replyMentions`), and the reply picker says
// which of the two it is. Handing a thread to a Non-Legal person also tags them, on the server.
//
// THE DEAL TEAM (LB-523, legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them). A
// comment that tags or hands the thread to somebody off the deal team asks first, exactly as the
// note box does (`mentionGate`): legal gets "Add to the deal team?", a Non-Legal writer is refused.
//
// Out of scope for this PR and deliberately absent: the Comments TAB (LB-160) and the counts on
// the Intake list.

import { Tip } from '@/clavia/shared/Tip'
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { onDocumentWrite } from '@/documentHost/web/written'
import { toast } from 'sonner'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { Face } from '@/clavia/shared/Face'
import { PeopleMenu, Popover, TICK, WaysMenu, useMenuAnchor, type Way } from '@/clavia/shared/Menus'
import { isImeKey } from '@/lib/ime'
import { ClaviaQuill } from '@/clavia/Quill'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { pbWhen } from '@/clavia/data/pbFormat'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import {
  isAuthor,
  heldByWord,
  replyWays,
  statusSavedMessage,
  threadWays,
  withoutPosition,
  type ReplyWayKey,
  type ThreadWayKey,
} from './commentWays'
import { quoteSpan } from './quoteRange'
import { measureCaret } from './caretPoint'
import { Words } from './mentionWords'
import { COMMENT_WRITING, commentRights, mayStartComment } from './commentWriting'
import { useDealTeamStep, type DealTeamRequest } from './dealTeamStep'
import { WordTagPrompt, useDismissedWordTags } from './wordTagPrompt'
import {
  commentNamed,
  editMentions,
  insertMention,
  keptMentions,
  mentionCaret,
  mentionRows,
  replyMentions,
  scanMention,
  wordTagsToAsk,
  type Mention,
  type MentionPerson,
  type MentionScan,
} from './mentions'
import {
  COMMENT_STATUS_LABEL,
  ENTITY,
  commentCounts,
  failureMessage,
  isLegalUser,
  splitCommentsByVersion,
  toIso,
  useChangeComment,
  useRefresh,
  type CommentRow,
  type CommentStatus,
  followerId,
  personName,
  type People,
} from '@/data'
import { RingNote } from '@/clavia/shared/Ring'

/* ── the words a thread is about, marked in the document ───────────────────── */

/** The highlight registry's name for the focused thread's words. `::highlight(rqp-wc)`. */
const FOCUS_HIGHLIGHT = 'rqp-wc'
/** And for the words a draft comment is being written about, while it is being written. */
const DRAFT_HIGHLIGHT = 'rqp-draft'

/**
 * The page's text nodes and what each one holds, in document order.
 *
 * Empty nodes are dropped: a Range anchored inside one marks nothing, and leaving them in
 * puts zero-length chunks on the boundaries `quoteSpan` searches.
 */
function textChunks(root: HTMLElement) {
  const nodes: Text[] = []
  const chunks: string[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (!node.data) continue
    nodes.push(node)
    chunks.push(node.data)
  }
  return { nodes, chunks }
}

/** The page's text as a quote is searched in: its text nodes, joined, in document order. */
export function pageText(root: HTMLElement): string {
  return textChunks(root).chunks.join('')
}

/** The Range a span names, or nothing when either end lands outside the nodes walked. */
function rangeOf(root: HTMLElement, quote: string | undefined): Range | null {
  const { nodes, chunks } = textChunks(root)
  const span = quoteSpan(chunks, quote)
  if (!span) return null
  const [si, so] = span.start
  const [ei, eo] = span.end
  const from = nodes[si]
  const to = nodes[ei]
  if (!from || !to) return null
  const range = new Range()
  range.setStart(from, so)
  range.setEnd(to, eo)
  return range
}

/**
 * Mark a thread's words in the document while `quote` is set, and bring them into view once.
 *
 * `CSS.highlights` rather than wrapping the words in a `<mark>`: the paragraphs are rendered
 * from tenant text as TEXT, deliberately (a document's content is data, never markup), so
 * there is nothing to wrap and nowhere to put an element without re-introducing that risk.
 * A highlight paints over the live text and touches no DOM.
 *
 * PAINTED AGAIN WHENEVER THE PAGE CHANGES (LB-591), as a template's blanks are (`useBlankMarks`).
 * A highlight holds a Range over the page's text nodes, and the live editor draws its page itself,
 * after the pane has rendered: it opens empty and fills once the document is read, and it redraws
 * blocks when somebody else's words or Word's arrive. None of that re-renders the pane, so a mark
 * painted once was painted on a page with no words yet (never found), or on nodes since replaced
 * (a collapsed Range, which marks nothing).
 *
 * Brought into view ONCE per thread opened (or document and version), when its words are first
 * found — never again on a repaint, so typing on the page does not pull the reader back to them.
 *
 * Painted over the blanks' mark (`priority`): a thread on "[Supplier]" must still show as that
 * thread's words, and the two yellows are close.
 *
 * FEATURE-DETECTED, and silent when it is missing. `CSS.highlights` is unsupported in older
 * Safari; the pane still lists, opens, replies and resolves there, which is the whole feature
 * minus a visual aid. Falling back to anything that edits the paragraphs would be worse.
 */
function useQuoteHighlight(
  name: string,
  pageRef: React.RefObject<HTMLElement | null>,
  quote: string | undefined,
  /** a new value brings the words into view again (another thread, version or document); null never scrolls */
  scrollKey: string | null,
  scroller?: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const registry = typeof CSS !== 'undefined' ? CSS.highlights : undefined
    if (!registry) return
    registry.delete(name)
    if (!quote) return
    let scrolled = scrollKey === null
    let timer = 0
    const paint = () => {
      const page = pageRef.current
      const range = page ? rangeOf(page, quote) : null
      if (!range) {
        registry.delete(name)
        return
      }
      const mark = new Highlight(range)
      mark.priority = 1
      registry.set(name, mark)
      const box = scroller?.current
      if (!scrolled && box) {
        scrolled = true
        // Measured against the scroll box, not the viewport: the document scrolls inside its own
        // pane, so `scrollIntoView` on the range would move the page behind it.
        const top = range.getBoundingClientRect().top - box.getBoundingClientRect().top
        box.scrollTo({ top: box.scrollTop + top - 160, behavior: 'smooth' })
      }
    }
    // at most one paint every 60ms (typing, a document loading), on a timer rather than a frame,
    // which a tab in the background never gets
    const later = () => {
      if (timer) return
      timer = window.setTimeout(() => {
        timer = 0
        paint()
      }, 60)
    }
    paint()
    // the whole document, not the page: the page and its scroll box can both be swapped for new
    // ones (a document opened from the Comments tab, a version picked, the editor mounting), and
    // the pane is not rendered again for any of it. Only while a thread's words are marked.
    const watch = new MutationObserver(later)
    watch.observe(document.body, { childList: true, subtree: true, characterData: true })
    return () => {
      watch.disconnect()
      window.clearTimeout(timer)
      registry.delete(name)
    }
  }, [name, pageRef, scroller, quote, scrollKey])
}

/* ── select words → a Comment button beside them ───────────────────────────── */

/** What a selection in the document became: the words, and where to float the button. */
interface Selected {
  quote: string
  top: number
  left: number
}

/** The automation truncates a stored quote to 400 characters, so a longer one is cut here
 *  too — otherwise the pane would look for words the row does not hold. */
const QUOTE_MAX = 400

/**
 * The words a selection covers, EXACTLY as they will be searched for later.
 *
 * `range.toString()`, not `String(selection)`, and the difference is the whole feature across
 * a paragraph break. The page text a quote is found in is the concatenation of its text nodes,
 * so `<p>…fees</p><p>Payment…</p>` reads as `"…feesPayment…"`. `String(selection)` inserts the
 * block breaks (`"…fees\n\nPayment…"`), which after whitespace-squashing becomes `"…fees
 * Payment…"` — a string that is NOT in the page text, so every quote spanning two paragraphs
 * would store fine, fail to be found, lose its highlight and sort to the bottom of the pane.
 * `Range.toString()` concatenates the same text nodes the TreeWalker walks, so what is stored
 * is a substring of what is searched, by construction.
 *
 * Trimmed, cut, and trimmed AGAIN: the automation stores `str(quote).take(400)` and its `str`
 * trims, so a cut that lands on a space would be stored shorter than it was sent. Each step
 * keeps the result a contiguous substring, which is what matters.
 */
const quoteOf = (range: Range) => range.toString().trim().slice(0, QUOTE_MAX).trim()

/**
 * Watch for a selection inside the document and offer to comment on it.
 *
 * ARMED ONLY WHEN THE VERSION HAS TEXT. On a PDF-only version there is nothing to select, so
 * the listeners are never attached rather than attached and never firing.
 */
function useSelectionComment(
  pageRef: React.RefObject<HTMLElement | null>,
  scroller: React.RefObject<HTMLElement | null>,
  armed: boolean,
) {
  const [selected, setSelected] = useState<Selected | null>(null)

  useEffect(() => {
    if (!armed) {
      setSelected(null)
      return
    }
    const page = pageRef.current
    if (!page) return
    const place = () => {
      const selection = getSelection()
      if (!selection?.rangeCount || selection.isCollapsed || !page.contains(selection.anchorNode)) {
        setSelected(null)
        return
      }
      const range = selection.getRangeAt(0)
      const quote = quoteOf(range)
      if (!quote) {
        setSelected(null)
        return
      }
      const box = range.getBoundingClientRect()
      setSelected({ quote, top: box.top, left: box.left + box.width / 2 })
    }
    // `mouseup`, not `selectionchange`, to OFFER: the selection changes on every pixel of a
    // drag, and a button that re-places itself under the moving pointer cannot be aimed at.
    const onUp = () => setTimeout(place, 0)
    const onKey = (e: KeyboardEvent) => {
      if (e.shiftKey) place()
    }
    // `selectionchange` only to WITHDRAW it, which should be immediate.
    const onChange = () => {
      if (getSelection()?.isCollapsed) setSelected(null)
    }
    const onScroll = () => setSelected(null)
    page.addEventListener('mouseup', onUp)
    page.addEventListener('keyup', onKey)
    document.addEventListener('selectionchange', onChange)
    scroller.current?.addEventListener('scroll', onScroll, { passive: true })
    const box = scroller.current
    return () => {
      page.removeEventListener('mouseup', onUp)
      page.removeEventListener('keyup', onKey)
      document.removeEventListener('selectionchange', onChange)
      box?.removeEventListener('scroll', onScroll)
    }
  }, [pageRef, scroller, armed])

  return { selected, clear: useCallback(() => setSelected(null), []) }
}

/**
 * The button that appears beside selected words.
 *
 * Fixed-position, because the selection rectangle is measured in viewport coordinates and the
 * document scrolls inside a pane of its own.
 */
function SelectionButton({ at, onPick }: { at: Selected; onPick: () => void }) {
  return (
    <button
      className="rqp-selc"
      type="button"
      style={{ top: Math.max(8, at.top - 38), left: Math.max(8, at.left - 54) }}
      // Keep the selection alive: the mousedown that would focus the button clears it first,
      // and the words being commented on are the whole point of the press.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onPick}
    >
      <span>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-6.5L8 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z" />
        </svg>
      </span>
      Comment
    </button>
  )
}

/* ── small pieces ──────────────────────────────────────────────────────────── */

/**
 * The CSS class for a status.
 *
 * `resolved` renders as `is-closed`: the pane's stylesheet came across from the prototype,
 * whose word for it was "closed", and every one of its rules spells it that way.
 */
const statusKey = (status: CommentStatus) => (status === 'resolved' ? 'closed' : status)
const statusClass = (status: CommentStatus) => `is-${statusKey(status)}`

/* The prototype's marks, verbatim: `MX_ST_MARK` for the mark on a card, and the filter's own
   `STI` for the status tabs (its open dot is a hair smaller). modules-work.js:1151, :3700. */
const ST_MARK = {
  open: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/></svg>',
  replied:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 7 5 11.5 9.5 16"/><path d="M5 11.5h8.5a5 5 0 0 1 5 5V18"/></svg>',
  closed:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 12.5 4 4 8-9"/></svg>',
}
const STI = { ...ST_MARK, open: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4.5"/></svg>' }

const StMark = ({ k, tab = false }: { k: 'open' | 'replied' | 'closed'; tab?: boolean }) => (
  <span className={`rqp-st-ic is-${k}`} dangerouslySetInnerHTML={{ __html: (tab ? STI : ST_MARK)[k] }} />
)

const DOTS_ICON = (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <circle cx="3.5" cy="8" r="1.2" />
    <circle cx="8" cy="8" r="1.2" />
    <circle cx="12.5" cy="8" r="1.2" />
  </svg>
)

const TICK10 = (
  <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 12.5 4 4 8-9" />
  </svg>
)

const CHEV12 = (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m7 10 5 5 5-5" />
  </svg>
)

const SEND_ICON = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
  </svg>
)

const RESOLVE_ICON = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 12.5 4 4 8-9" />
  </svg>
)
const EDIT_ICON = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 5.5l4 4L9 19H5v-4z" />
  </svg>
)

/** The trash can a comment's Delete wears, here and in a chat's Comments (LB-589). */
export const TRASH_ICON = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
  </svg>
)

const REOPEN_ICON = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" />
    <path d="M4.5 4.5v3.7h3.7" />
  </svg>
)

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

/** When a comment or a reply was said, one way for both: "Today, 16:39", "Yesterday, 09:12", "22 Sept" (PB-18). */
const whenSaid = (at: number | undefined) => (at ? pbWhen(toIso(at)) : '')

/*
 * WHO IS WHO. People here are PLATFORM USERS (dec.2026-10-31.intake-people-are-platform-users),
 * the same `usePeople()` the request page's note box reads: `author.userId`, `assignee`,
 * `mentions[].userId` and `replies[].author.userId` all hold a platform user id, and so does the
 * session. Member rows (`OBJ_lb_member`) are not consulted — most carry no platform user id, so
 * reading "me" off one left the signed-in person unrecognised and the @ list short.
 */

/** The signed-in person's platform user id, or `undefined` when the session names nobody. */
const meOf = (people: People) => followerId(people.me)

/** The signed-in person's own name, for their face. */
const myName = (people: People) => people.me.name?.trim() || 'You'

/** Who said it, in words: the name the legal row stored, else the app's user list. Never a raw id,
 *  and never the position Word puts in brackets after a name (LB-423). */
const nameOf = (people: People, userId: string | undefined, label: string | undefined) =>
  personName(people, userId, withoutPosition(label)) ?? 'Someone'

/** "You" when it is the reader, as the prototype's `youOr2`. */
const youOr = (people: People, userId: string | undefined, label: string | undefined) =>
  isMe(people, userId) ? 'You' : nameOf(people, userId, label)

/**
 * Who has the thread, in words. NEVER A RAW ID — the same rule `AssigneeButton` keeps.
 * `assignee` is a platform user id: the app's user list names it, then the name the row
 * carries (`assigneeName`); an id with neither reads as "someone".
 */
function assigneeLabel(people: People, comment: CommentRow): string | null {
  if (!comment.assignee) return comment.assignee_name ?? null
  return people.byId.get(comment.assignee)?.name ?? comment.assignee_name ?? 'someone'
}

const isMe = (people: People, platformId: string | undefined) => {
  const me = meOf(people)
  return !!me && platformId?.trim() === me
}

/** Each key of a comment's ⋯ as the menu draws it (who gets which is `commentWays`). */
const THREAD_WAY: Record<ThreadWayKey, Way> = {
  edit: { key: 'edit', name: 'Edit comment', icon: EDIT_ICON },
  resolve: { key: 'resolve', name: 'Resolve thread', icon: RESOLVE_ICON },
  reopen: { key: 'reopen', name: 'Reopen thread', icon: REOPEN_ICON },
  delete: { key: 'delete', name: 'Delete thread', icon: TRASH_ICON, danger: true },
}

/** Each key of a reply's ⋯ as the menu draws it (who gets which is `commentWays`). */
const REPLY_WAY: Record<ReplyWayKey, Way> = {
  edit: { key: 'edit', name: 'Edit reply', icon: EDIT_ICON },
  delete: { key: 'delete', name: 'Delete reply', icon: TRASH_ICON, danger: true },
}

/** Resolve or reopen: the only two status changes a screen calls (legal-comment §10). */
const statusWays = (status: CommentStatus): Way[] =>
  status === 'resolved'
    ? [{ key: 'reopen', name: 'Reopen thread', icon: REOPEN_ICON }]
    : [{ key: 'resolve', name: 'Resolve thread', icon: RESOLVE_ICON }]

/* ── the @ people list, shared by the composer and the edit box ─────────────── */

/**
 * Naming somebody with an at sign in a box of words — the ONE copy of it, used by the composer
 * (a new thread, a reply) and by the edit box (LB-434), so that what the list offers, how a
 * pick is written into the words, and which keys it owns cannot drift between the two.
 *
 * It holds who was picked; the caller decides what to send (`keptMentions` for a new comment,
 * `editMentions` for an edit). `onKey` answers `true` when the key was the list's: while the
 * list is up it owns Enter and Escape, so Enter does not post a half-typed name and Escape shuts
 * the list before it closes anything else.
 */
function useMentionPicker({
  people,
  enabled,
  box,
  text,
  setText,
}: {
  people: People
  enabled: boolean
  box: React.RefObject<HTMLTextAreaElement | null>
  text: string
  setText: (value: string) => void
}) {
  const [picked, setPicked] = useState<MentionPerson[]>([])
  const [at, setAt] = useState<MentionScan | null>(null)
  const [point, setPoint] = useState<{ left: number; top: number; bottom: number } | null>(null)

  const candidates = mentionRows(people.users, { meId: meOf(people), query: at?.query ?? '' })

  const scan = (value: string, caret: number) => setAt(enabled ? scanMention(value, caret) : null)

  useLayoutEffect(() => {
    const el = box.current
    setPoint(at && el ? measureCaret(el, mentionCaret(at)) : null)
  }, [at, text, box])

  const pick = (id: string) => {
    const person = candidates.find((u) => u.id === id)
    if (!person || !at) return
    const next = insertMention(text, at, person.name)
    setText(next.value)
    setPicked((was) => (was.some((p) => p.id === person.id) ? was : [...was, person]))
    setAt(null)
    requestAnimationFrame(() => {
      box.current?.focus()
      box.current?.setSelectionRange(next.caret, next.caret)
    })
  }

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>): boolean => {
    if (!at || !(e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey && candidates.length))) return false
    e.preventDefault()
    e.stopPropagation()
    if (e.key === 'Escape') setAt(null)
    else pick(candidates[0]!.id)
    return true
  }

  /** the list itself, under the caret; `sub` says what a pick here does */
  const menu = (sub: string) =>
    at && box.current ? (
      <PeopleMenu
        anchor={box.current}
        at={point ?? undefined}
        label="Mention someone"
        head="Mention someone"
        sub={sub}
        rows={candidates.map((u) => ({
          key: u.id,
          name: u.name,
          sub: u.email,
          face: <Face name={u.name} className="pb-av mx-ap-av" />,
        }))}
        empty={people.error ? 'Could not load the people of this app.' : 'Nobody else uses this app yet.'}
        loading={people.loading ? 'Loading people…' : undefined}
        onPick={pick}
        onClose={() => setAt(null)}
      />
    ) : null

  const reset = () => {
    setPicked([])
    setAt(null)
  }

  /** puts back who was picked, with the words of a send that did not go */
  const restore = (was: MentionPerson[]) => setPicked(was)

  return { picked, scan, onKey, menu, reset, restore }
}

/* ── the composer, shared by a new comment and a reply ─────────────────────── */

/**
 * The one place words are typed, and the one place a thread can be handed over.
 *
 * `assignTo` is offered HERE and only here, because `op: 'add'` and `op: 'reply'` are the
 * only two ops that read it — see the file header. As in the prototype (modules-work.js
 * `asgRow`), Assign to appears once somebody is named in the words, and hands the thread to
 * one of the people named; nothing is written until the words are sent.
 */
export function Composer({
  placeholder,
  label,
  sendLabel,
  busy,
  people,
  storesMentions = false,
  mentions = true,
  onSend,
  autoFocus,
}: {
  placeholder: string
  /** The accessible name, when the placeholder is advertising the at sign rather than naming the box. */
  label?: string
  sendLabel: string
  busy: boolean
  people: People
  /** kept for callers; who has it now is not shown in the composer any more */
  assignee?: string
  assigneeName?: string | null
  /**
   * Whether what is written here STORES a mention — a new thread, and a Legal writer's reply
   * (LB-523); not a Non-Legal writer's reply, whose tags Change Comment drops. It changes nothing
   * about how the picker behaves and only what it says about itself: see the file header.
   */
  storesMentions?: boolean
  /** false where nobody is named (a playbook's comments, LB-267): the at sign lists no one, so
   *  nobody is named and Assign to never shows */
  mentions?: boolean
  /** a send that answers `false` (now or once it settles) was not saved: its words come back */
  onSend: (text: string, assignTo: { userId: string; name: string } | null, mentions: Mention[]) => void | boolean | Promise<boolean | void>
  autoFocus?: boolean
}) {
  const [text, setText] = useState('')
  const [asgOn, setAsgOn] = useState(false)
  const [asgWho, setAsgWho] = useState<string | null>(null)
  const { anchor, toggle, close } = useMenuAnchor()
  const box = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (autoFocus) box.current?.focus()
  }, [autoFocus])

  /* ── naming a colleague, on LB-96's parts ──────────────────────────────── */

  // Everyone picked while this was being written. `keptMentions` cuts it back at send time to
  // the ones whose name is STILL in the words, so picking someone and then deleting the name
  // does not send a mention of them.
  const { picked, scan, onKey, menu, reset, restore: restorePicked } = useMentionPicker({ people, enabled: mentions, box, text, setText })

  // Grow with the words, as the prototype's box does (to 160px).
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight + 2, 160)}px`
  }, [text])

  // Who Assign to can hand the thread to: the people named in the words right now.
  const named = keptMentions(text, picked)
  const who = named.find((m) => m.userId === asgWho) ?? named[0] ?? null

  const ready = text.trim().length > 0 && !busy
  const send = () => {
    if (!ready) {
      box.current?.focus()
      return
    }
    const body = text.trim()
    const sent = onSend(body, asgOn && who ? { userId: who.userId, name: who.name } : null, keptMentions(body, picked))
    // a refused send must not look like a saved one: the box keeps its words (PB-23), and the people
    // picked and the Assign to with them, so sending again tags and assigns the same (LB-523)
    if (sent === false) return
    const had = { picked, asgOn, asgWho }
    setText('')
    setAsgOn(false)
    setAsgWho(null)
    reset()
    if (!(sent instanceof Promise)) return
    const restore = (ok: boolean | void) => {
      // only into a box still empty: words typed since are not overwritten
      if (ok !== false || box.current?.value) return
      setText(body)
      restorePicked(had.picked)
      setAsgOn(had.asgOn)
      setAsgWho(had.asgWho)
    }
    void sent.then(restore, () => restore(false))
  }

  return (
    <div
      className={`wd-reply-box${named.length ? ' is-tall' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) box.current?.focus()
      }}
    >
      <textarea
        ref={box}
        className="wd-in"
        rows={1}
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        value={text}
        disabled={busy}
        aria-haspopup="listbox"
        onChange={(e) => {
          setText(e.target.value)
          scan(e.target.value, e.target.selectionStart ?? e.target.value.length)
        }}
        onClick={(e) => scan(text, e.currentTarget.selectionStart ?? text.length)}
        onKeyUp={(e) => {
          if (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End') {
            scan(text, e.currentTarget.selectionStart ?? text.length)
          }
        }}
        onKeyDown={(e) => {
          // Enter that picks a word in Japanese, Chinese or Korean input is not a send (LB-133)
          if (isImeKey(e)) return
          // while the list is up it owns Enter and Escape (`useMentionPicker`)
          if (onKey(e)) return
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            send()
          }
        }}
      />
      {menu(storesMentions ? MENTION_STORED : REPLY_TAG_IS_WORDS)}
      <div className="wd-reply-bar">
        {/* Assign to sits inside the box: a toggle with the person beside it, shown once
            somebody is named (modules-work.js `asgRow`). */}
        <div className={`wd-asg2${asgOn ? ' is-on' : ''}`} hidden={!named.length}>
          <button
            className="wd-asg2-t"
            type="button"
            role="checkbox"
            aria-checked={asgOn}
            disabled={busy}
            onClick={(e) => {
              e.stopPropagation()
              setAsgOn((on) => !on)
            }}
          >
            <span className="wd-asg2-ck">{TICK10}</span>
            Assign to
          </button>
          <button
            className="wd-asg-who"
            type="button"
            aria-haspopup="menu"
            aria-expanded={!!anchor}
            disabled={named.length < 2}
            onClick={(e) => {
              e.stopPropagation()
              toggle(e)
            }}
          >
            {who && (
              <>
                <Face name={who.name} className="pb-av wd-men-av" />
                <span>{who.name.split(' ')[0]}</span>
                {named.length > 1 && <span className="wd-asg-c">{CHEV12}</span>}
              </>
            )}
          </button>
        </div>
        <button
          className="wd-send"
          type="button"
          aria-label={sendLabel}
          title={sendLabel}
          disabled={!ready}
          onClick={(e) => {
            e.stopPropagation()
            send()
          }}
        >
          {SEND_ICON}
        </button>
      </div>
      {anchor && (
        <WaysMenu
          anchor={anchor}
          onClose={close}
          small
          ways={named.map((m) => ({
            key: m.userId,
            name: m.name,
            icon: <Face name={m.name} className="pb-av wd-men-av" />,
            on: m.userId === who?.userId,
          }))}
          onPick={(userId) => {
            setAsgWho(userId)
            setAsgOn(true)
            box.current?.focus()
          }}
        />
      )}
    </div>
  )
}

/* ── one thread ────────────────────────────────────────────────────────────── */

/** A small menu hanging from a control on the card: resolve or reopen. */
/** A button that opens a short menu of ways — the ⋯ and the status mark both use it. */
function MenuButton({
  className,
  label,
  ways,
  disabled,
  onPick,
  children,
}: {
  className: string
  label: string
  ways: Way[]
  disabled: boolean
  onPick: (key: string) => void
  children: React.ReactNode
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button
        className={className}
        type="button"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={!!anchor}
        disabled={disabled}
        onClick={toggle}
      >
        {children}
      </button>
      {anchor && <WaysMenu anchor={anchor} onClose={close} small ways={ways} onPick={onPick} />}
    </>
  )
}

/** What the @ list says where a pick is stored as a mention: on a new comment, an edit of one, and legal's reply. */
const MENTION_STORED = 'They are named in the comment. Nobody is notified yet.'
/** And where it is not: a Non-Legal writer's reply, whose tags Change Comment drops (LB-523). */
const REPLY_TAG_IS_WORDS = 'The name goes into the words only. Tick Assign to to hand the thread over.'

/**
 * Words being changed in place: the prototype's `editBox` (`wd-editw`). Enter keeps them,
 * Shift+Enter is a new line, Escape gives up. Empty words are not sent — the automation
 * refuses them (`an empty comment`), so Save waits for something to keep.
 *
 * Editing a COMMENT offers the same @ list as a new one (LB-434,
 * legal-comment.r.a-name-an-edit-adds-is-a-mention): pass `mentioned`, the names the comment
 * already holds, and `onSave` gets `editMentions` — those still in the words plus anyone picked.
 * A reply stores no mention (see the file header), so its edit box has no list.
 */
function EditBox({
  initial,
  busy,
  onSave,
  onCancel,
  people,
  mentioned,
}: {
  initial: string
  busy: boolean
  onSave: (text: string, mentions: Mention[]) => void
  onCancel: () => void
  people: People
  /** the comment's stored mentions; absent where an edit cannot store one (a reply, a playbook) */
  mentioned?: readonly { user_id?: string; name?: string }[]
}) {
  const [text, setText] = useState(initial)
  const ed = useRef<HTMLTextAreaElement>(null)
  const picker = useMentionPicker({ people, enabled: !!mentioned, box: ed, text, setText })
  const grow = () => {
    const el = ed.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight + 2, 200)}px`
  }
  useLayoutEffect(() => {
    const el = ed.current
    if (!el) return
    el.focus()
    el.setSelectionRange(el.value.length, el.value.length)
    grow()
  }, [])
  const keep = () => {
    const v = text.trim()
    if (!v || busy) return
    // unchanged words are not a change: nothing is sent, and no "edited" mark is earned
    if (v === initial.trim()) return onCancel()
    onSave(v, mentioned ? editMentions(v, mentioned, picker.picked) : [])
  }
  return (
    <div className="wd-editw" onClick={(e) => e.stopPropagation()}>
      <textarea
        ref={ed}
        className="wd-edit"
        rows={1}
        aria-label="Edit"
        value={text}
        readOnly={busy}
        aria-busy={busy}
        aria-haspopup={mentioned ? 'listbox' : undefined}
        onChange={(e) => {
          setText(e.target.value)
          picker.scan(e.target.value, e.target.selectionStart ?? e.target.value.length)
          grow()
        }}
        onClick={(e) => picker.scan(text, e.currentTarget.selectionStart ?? text.length)}
        onKeyUp={(e) => {
          if (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End') {
            picker.scan(text, e.currentTarget.selectionStart ?? text.length)
          }
        }}
        onKeyDown={(e) => {
          e.stopPropagation()
          if (isImeKey(e)) return
          if (picker.onKey(e)) return
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            keep()
          }
          if (e.key === 'Escape') onCancel()
        }}
      />
      {picker.menu(MENTION_STORED)}
      <div className="wd-edit-bar">
        <button className="rqp-cmtpop-txt" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="pb-btn pb-btn--primary wd-edit-save" type="button" disabled={busy || !text.trim()} onClick={keep}>
          Save
        </button>
      </div>
    </div>
  )
}

/**
 * Who a thread can be handed to: you first, then everyone else who uses the app, by name. The
 * person who has it now is always listed, so their tick shows even when they are not among the
 * app's users any more.
 */
function reassignees(people: People, comment: CommentRow): { id: string; name: string; you: boolean }[] {
  const me = meOf(people)
  const others = people.users.filter((u) => u.id !== me).sort((a, b) => a.name.localeCompare(b.name))
  const rows = [...(me ? [{ id: me, name: myName(people), you: true }] : []), ...others.map((u) => ({ id: u.id, name: u.name, you: false }))]
  const has = comment.assignee?.trim()
  if (has && !rows.some((r) => r.id === has)) rows.splice(me ? 1 : 0, 0, { id: has, name: assigneeLabel(people, comment) ?? has, you: false })
  return rows
}

export function CommentCard({
  comment,
  people,
  open,
  /** this thread is on a version the reader is not looking at */
  elsewhere,
  replying,
  changingStatus,
  onOpen,
  onReply,
  onResolve,
  onReopen,
  editing = false,
  onEdit,
  onEditReply,
  onDelete,
  onDeleteReply,
  canReply = true,
  canChangeStatus = true,
  canReopen = true,
  mentions = true,
  replyTags = false,
  onSend,
  onReassign,
  notice,
}: {
  comment: CommentRow
  people: People
  open: boolean
  elsewhere: boolean
  /** ONE GATE PER CONTROL: a reply in flight must not disable Resolve, and the reverse */
  replying: boolean
  changingStatus: boolean
  onOpen: () => void
  /** a reply that answers `false` (now or once it settles) was not saved: its words come back */
  onReply: (
    text: string,
    assignTo: { userId: string; name: string } | null,
    mentions: Mention[],
  ) => void | boolean | Promise<boolean | void>
  onResolve: () => void
  onReopen: () => void
  /** an edit or a delete is on its way: the words and the menus wait for it */
  editing?: boolean
  /** Edit and Delete are offered to the AUTHOR only (legal-comment.r.only-its-author-may-edit-or-delete-it).
   *  `mentions`: who the edited words name (LB-434); empty where nobody can be named. */
  onEdit?: (text: string, mentions: Mention[]) => Promise<boolean>
  onEditReply?: (replyId: string, text: string) => Promise<boolean>
  onDelete?: () => void
  /** asks first, then hides the reply and keeps its words (LB-278) */
  onDeleteReply?: (replyId: string) => void
  /** may this person reply here — legal, or a thread that mentions them or that they wrote */
  canReply?: boolean
  /** may this person resolve or reopen it — legal, or their own thread */
  canChangeStatus?: boolean
  /** false where a resolved thread stays resolved (a playbook's comments, LB-267) */
  canReopen?: boolean
  /** false where nobody is named: the reply box lists no one */
  mentions?: boolean
  /** the reply box's tags are stored (a Legal writer, LB-523); otherwise they stay words */
  replyTags?: boolean
  /** Send to Clavia on the ⋯, where a thread can be handed to the assistant (a playbook's owner) */
  onSend?: () => void
  /** "Assigned to ▾": hand the thread to someone else, or to nobody (`op: 'assign'`) */
  onReassign?: (to: { userId: string; name: string } | null) => void
  /** drawn under the words, open or shut: legal's "Tagged in Word" prompt (./wordTagPrompt) */
  notice?: React.ReactNode
}) {
  // the band's "Assigned to ▾" menu (proto src/modules-work.js:3582 `wd-band-who`)
  const [whoAt, setWhoAt] = useState<HTMLElement | null>(null)
  // What is being rewritten in place: the comment itself, one reply by id, or nothing.
  const [rewriting, setRewriting] = useState<'thread' | { reply: string } | null>(null)
  const mine = isAuthor(meOf(people), comment.owner_user_id)
  // a thread that folds shut gives up whatever was being rewritten in it
  useEffect(() => {
    if (!open) setRewriting(null)
  }, [open])
  const who = youOr(people, comment.who_user_id, comment.who_label)
  const k = statusKey(comment.status)
  const assignedTo = assigneeLabel(people, comment)
  const done = comment.status === 'resolved'

  // Replies hang off the comment: one trunk from the author's face down to the last reply, each
  // reply curving off it into its own face (modules-work.js `threadLines`). The trunk's length
  // depends on laid-out heights, so it is measured, and measured again whenever the thread
  // changes size — a reply landing, or the composer growing when somebody is named.
  const cardRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const card = cardRef.current
    const th = open ? card?.querySelector<HTMLElement>(':scope > .wd-thread') : null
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
        rw.classList.toggle('no-hook', i < rows.length - 1) // only the last reply curls into the trunk
      })
      const lf = rows[rows.length - 1].querySelector('.wd-av')?.getBoundingClientRect()
      if (!lf) return
      th.style.setProperty('--t-top', `${a.bottom + 4 - t.top}px`)
      th.style.setProperty('--t-h', `${Math.max(0, lf.top + lf.height / 2 - 10 - (a.bottom + 4))}px`)
      th.style.setProperty('--t-x', `${a.left + a.width / 2 - t.left - 0.75}px`)
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(th)
    return () => ro.disconnect()
  }, [open, done, comment.replies.length])

  // An assigned thread carries it across the top, as in Word: a circle to mark it done, and who
  // has it. Who has it is a LABEL: no op clears or changes an assignment outside a reply.
  const band = assignedTo ? (
    <div className={`wd-band${done ? ' is-done' : ''}`}>
      {/* Only someone who may change the status gets the circle as a control; anyone else sees
          where it stands and nothing to press (Change Comment would refuse it). */}
      {canChangeStatus ? (
        <button
          className="wd-band-ck"
          type="button"
          role="checkbox"
          aria-checked={done}
          aria-label={done ? 'Reopen' : 'Mark done'}
          title={done ? 'Reopen' : 'Mark done'}
          disabled={changingStatus}
          onClick={(e) => {
            e.stopPropagation()
            if (done) onReopen()
            else onResolve()
          }}
        >
          {TICK10}
        </button>
      ) : (
        <span className="wd-band-ck is-static" role="img" aria-label={done ? 'Done' : 'Not done'}>
          {TICK10}
        </span>
      )}
      <span className="wd-band-t">
        Assigned to{' '}
        {canChangeStatus && onReassign ? (
          // The prototype's `wd-band-who`: who has it, as a control — Unassign, then You and
          // everyone else, the one who has it ticked. Change Comment's `assign` op answers it.
          <button
            className="wd-band-who"
            type="button"
            aria-haspopup="menu"
            aria-expanded={!!whoAt}
            title="Change assignee"
            onClick={(e) => {
              e.stopPropagation()
              const el = e.currentTarget
              setWhoAt((a) => (a ? null : el))
            }}
          >
            {isMe(people, comment.assignee) ? (
              'you'
            ) : (
              <>
                <Face name={assignedTo} className="pb-av wd-band-av" />
                {assignedTo}
              </>
            )}
            <span className="wd-asg-c">{CHEV12}</span>
          </button>
        ) : isMe(people, comment.assignee) ? (
          'you'
        ) : (
          <>
            <Face name={assignedTo} className="pb-av wd-band-av" />
            {assignedTo}
          </>
        )}
      </span>
      {whoAt && onReassign && (
        // a press in the portal must not reach the card under it, which would open the thread
        <span hidden onClick={(e) => e.stopPropagation()}>
          <PopMenu
            anchor={whoAt}
            align="start"
            onClose={() => setWhoAt(null)}
            items={[
              { label: 'Unassign', run: () => onReassign(null) },
              { rule: true },
              ...reassignees(people, comment).map(
                (u): MenuEntry => ({
                  label: u.you ? 'You' : u.name,
                  tick: u.id === comment.assignee?.trim(),
                  run: () => u.id !== comment.assignee?.trim() && onReassign({ userId: u.id, name: u.name }),
                }),
              ),
            ]}
          />
        </span>
      )}
    </div>
  ) : null

  const ways = threadWays(comment.status, mine, canChangeStatus).filter((key) =>
    key === 'edit' ? !!onEdit : key === 'delete' ? !!onDelete : key === 'reopen' ? canReopen : true,
  )
  const menu: Way[] = [...(onSend && !done ? [{ key: 'send', name: 'Send to Clavia', icon: SEND_ICON }] : []), ...ways.map((key) => THREAD_WAY[key])]
  const head = (
    <div className="wd-top">
      <Face name={nameOf(people, comment.who_user_id, comment.who_label)} className="pb-av wd-av" />
      <div className="wd-mh">
        <b>{who}</b>
        {/* no External tag: who wrote it is said by the name alone (LB-423); `author.external` is still read */}
        <span className="wd-when">
          {/* the same words as a reply under it: "Today, 16:39" (PB-18) */}
          {whenSaid(comment.at)}
          {comment.edited_at ? ' · edited' : ''}
        </span>
      </div>
      <span className="pb-grow" />
      {/* right edge: ⋯ (on hover), then the status, which is itself the way to change it */}
      {rewriting !== 'thread' && menu.length > 0 && (
        <MenuButton
          className="wd-dots"
          label="More actions"
          ways={menu}
          disabled={changingStatus || editing}
          onPick={(key) => {
            if (key === 'edit') {
              if (!open) onOpen()
              setRewriting('thread')
            } else if (key === 'delete') onDelete?.()
            else if (key === 'send') onSend?.()
            else if (key === 'resolve') onResolve()
            else onReopen()
          }}
        >
          {DOTS_ICON}
        </MenuButton>
      )}
      {/* open is the default and shows nothing; Replied and Resolved show their mark */}
      {k !== 'open' &&
        (canChangeStatus && (canReopen || !done) ? (
          <MenuButton
            className={`wd-st wd-tag wd-tag--ic is-${k}`}
            label={`${COMMENT_STATUS_LABEL[comment.status]}. Change status`}
            ways={statusWays(comment.status)}
            disabled={changingStatus}
            onPick={(key) => (key === 'resolve' ? onResolve() : onReopen())}
          >
            <StMark k={k} />
          </MenuButton>
        ) : (
          <span className={`wd-st wd-tag wd-tag--ic is-${k}`} role="img" aria-label={COMMENT_STATUS_LABEL[comment.status]}>
            <StMark k={k} />
          </span>
        ))}
    </div>
  )

  // The names this thread STORED, drawn apart from the words.
  const text =
    open && rewriting === 'thread' && onEdit ? (
      <EditBox
        initial={comment.text}
        busy={editing}
        people={people}
        mentioned={mentions ? comment.mentions : undefined}
        onCancel={() => setRewriting(null)}
        onSave={(v, named) => void onEdit(v, named).then((ok) => ok && setRewriting(null))}
      />
    ) : (
      <div className="wd-t">
        <Words text={comment.text} mentions={comment.mentions} atClass="wd-at" />
      </div>
    )

  if (!open) {
    const ctx = [
      elsewhere && comment.version ? `On v${comment.version}` : null,
      comment.replies.length ? plural(comment.replies.length, 'reply', 'replies') : null,
    ]
      .filter(Boolean)
      .join(' · ')
    return (
      <div
        className={`wd-card ${statusClass(comment.status)}${band ? ' has-band' : ''}`}
        data-cid={comment.id}
        role="button"
        tabIndex={0}
        aria-expanded={false}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpen()
          }
        }}
      >
        {band}
        {head}
        {text}
        {notice}
        {ctx && <div className="wd-ctx">{ctx}</div>}
      </div>
    )
  }

  const me = myName(people)
  // only what this card was given a handler for, so no menu entry is a dead control
  const replyMenu = (own: boolean) =>
    replyWays(own).filter((key) => (key === 'edit' ? !!onEditReply : !!onDeleteReply))
  const replies = comment.replies.map((reply) => {
    const by = nameOf(people, reply.who_user_id, reply.who_label)
    const own = isAuthor(meOf(people), reply.owner_user_id)
    const inEdit = typeof rewriting === 'object' && rewriting?.reply === reply.id
    return (
      <div className={`wd-msg is-reply${own ? ' is-own' : ''}`} key={reply.id}>
        <Face name={by} className="pb-av wd-av" />
        <div className="wd-mb">
          <div className="wd-mh">
            <b>{youOr(people, reply.who_user_id, reply.who_label)}</b>
            <span className="wd-when">
              {whenSaid(reply.at)}
              {reply.edited ? ' · edited' : ''}
            </span>
            {/* Yours can be edited and deleted. A delete hides the reply and keeps its words,
                as a thread's does (Sujal Aggarwal, 2026-11-02, LB-278) — see commentWays.ts. */}
            {replyMenu(own).length > 0 && !inEdit && (
              <MenuButton
                className="wd-dots"
                label="More actions"
                ways={replyMenu(own).map((key) => REPLY_WAY[key])}
                disabled={editing}
                onPick={(key) => {
                  if (key === 'delete') onDeleteReply?.(reply.id)
                  else setRewriting({ reply: reply.id })
                }}
              >
                {DOTS_ICON}
              </MenuButton>
            )}
          </div>
          {inEdit && onEditReply ? (
            <EditBox
              initial={reply.text}
              busy={editing}
              people={people}
              onCancel={() => setRewriting(null)}
              onSave={(v) => void onEditReply(reply.id, v).then((ok) => ok && setRewriting(null))}
            />
          ) : (
            <div className="wd-mt">
              <Words text={reply.text} mentions={undefined} />
            </div>
          )}
        </div>
      </div>
    )
  })

  // No composer on a resolved thread: `op: 'reply'` sets the status back to `replied`, so a
  // reply here would silently reopen what somebody closed. It reopens from its ⋯ or its tick.
  // No composer either for someone Change Comment would refuse (`you can reply only to a
  // comment that mentions you`).
  const row = done || !canReply ? null : (
    <div className="wd-msg is-reply wd-reply">
      <Face name={me} className="pb-av wd-av" />
      <div className="wd-reply-col">
        <Composer
          placeholder={mentions ? '@mention or reply' : 'Reply'}
          label="Reply"
          sendLabel="Reply"
          busy={replying}
          people={people}
          mentions={mentions}
          storesMentions={replyTags}
          onSend={onReply}
        />
      </div>
    </div>
  )

  return (
    <div ref={cardRef} className={`wd-card is-on ${statusClass(comment.status)}${band ? ' has-band' : ''}`} data-cid={comment.id}>
      {band}
      {head}
      {text}
      {notice}
      {!row ? (
        replies.length ? <div className="wd-thread">{replies}</div> : null
      ) : (
        <div className="wd-thread">
          {replies}
          {row}
        </div>
      )}
    </div>
  )
}

/* ── the pane's own chrome ─────────────────────────────────────────────────── */

const BUBBLE_D = 'M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z'

/**
 * Nothing here yet, and what to do about it — the prototype's `rqp-cp-empty`.
 *
 * Pure, and exported, so a story can show it beside a full thread.
 */
export function CommentsEmpty({
  anchorable,
  canStart = true,
  writing = COMMENT_WRITING,
}: {
  anchorable: boolean
  canStart?: boolean
  /** off (Phase 1, ./commentWriting): nobody writes here, so the line offers nothing to do */
  writing?: boolean
}) {
  return (
    <div className="rqp-cp-empty">
      <span className="rqp-cp-empty-ic">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={BUBBLE_D} />
        </svg>
      </span>
      <b>No comments yet</b>
      {/* Never "select any words" on a version that has none to select. */}
      <p>
        {!writing
          ? COMMENTS_READ_ONLY_EMPTY
          : !canStart
          ? 'A comment that mentions you shows here, and you can reply to it.'
          : anchorable
          ? 'Select any words in the document and choose Comment.'
          : 'This version is a file with no text to select, so a comment goes on the version as a whole. Choose Comment above.'}
      </p>
    </div>
  )
}

/** The empty Comments line while comments are read only (Phase 1, ./commentWriting). */
export const COMMENTS_READ_ONLY_EMPTY = 'Comments on this document show here.'

/**
 * Where the threads on this document stand, as tabs: All, Open, Replied, Resolved, each with
 * its count (modules-work.js `statusTabs`). `null` is All.
 */
export function StatusFilter({
  counts,
  only,
  onOnly,
  children,
  statuses = ['open', 'replied', 'resolved'],
}: {
  counts: Record<CommentStatus, number>
  /** the statuses a thread can have here; a playbook's are open and resolved (LB-267) */
  statuses?: CommentStatus[]
  only: CommentStatus | null
  onOnly: (status: CommentStatus | null) => void
  /** what sits at the row's right edge: the assignee filter */
  children?: React.ReactNode
}) {
  const all = counts.open + counts.replied + counts.resolved
  const tabs: [CommentStatus | null, number][] = [[null, all], ...statuses.map((st): [CommentStatus, number] => [st, counts[st]])]
  return (
    <div className="rqp-cp-tools">
      <div className="rqp-cp-row rqp-cp-row2">
        <div className="pb-tabs rqp-cp-stabs" role="tablist" aria-label="Show one status only">
          {tabs.map(([key, n]) => {
            const tab = (
              <button
                key={key ?? 'all'}
                className="pb-tab"
                type="button"
                role="tab"
                aria-selected={only === key}
                aria-label={key ? `${n} ${COMMENT_STATUS_LABEL[key].toLowerCase()}` : `All, ${n}`}
                onClick={() => onOnly(key)}
              >
                {key ? <StMark k={statusKey(key)} tab /> : null}
                {key ? <span className="rqp-stab-w">{COMMENT_STATUS_LABEL[key]}</span> : 'All'}
                <span className="pb-tab-n">{n}</span>
              </button>
            )
            // in a narrow pane a status tab is its mark alone, so hovering says what the mark
            // means — a native title came too late to be seen (Slack, 20 Nov: "what does orange mean")
            return key ? (
              <Tip key={key} label={`${COMMENT_STATUS_LABEL[key]} threads`}>
                {tab}
              </Tip>
            ) : (
              tab
            )
          })}
        </div>
        <span className="pb-grow" />
        {children}
      </div>
    </div>
  )
}

/**
 * Where a thread stands, as one dropdown — the Comments tab's `sBtn` and its `pop` list
 * (proto src/modules-work.js:3719): All statuses, Open, Replied, Resolved, each with its mark
 * and count and a tick on the one chosen. A status with nothing in it cannot be picked.
 */
function StatusMenu({
  threads,
  only,
  onOnly,
}: {
  /** the threads on this document, already narrowed to the people chosen */
  threads: CommentRow[]
  only: CommentStatus | null
  onOnly: (status: CommentStatus | null) => void
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  const counts = commentCounts(threads)
  const rows: [CommentStatus | null, string, number][] = [
    [null, 'All statuses', threads.length],
    ['open', COMMENT_STATUS_LABEL.open, counts.open],
    ['replied', COMMENT_STATUS_LABEL.replied, counts.replied],
    ['resolved', COMMENT_STATUS_LABEL.resolved, counts.resolved],
  ]
  return (
    <>
      <button
        className={`rqp-cp-f${only ? ' is-set' : ''}`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={!!anchor}
        onClick={toggle}
      >
        {/* no mark for All statuses */}
        {only ? <StMark k={statusKey(only)} tab /> : null}
        {only ? COMMENT_STATUS_LABEL[only] : 'All statuses'}
        <span className="rqp-cp-fc">{CHEV12}</span>
      </button>
      {anchor && (
        <Popover anchor={anchor} onClose={close} className="rqp-fpop" label="Status" alignRight>
          <div role="listbox">
            {rows.map(([key, label, n]) => (
              <button
                key={key ?? 'all'}
                className={`rqp-fpop-r${only === key ? ' is-on' : ''}`}
                type="button"
                role="option"
                aria-selected={only === key}
                disabled={!n && only !== key && key !== null}
                onClick={() => {
                  close()
                  onOnly(key)
                }}
              >
                {key ? <StMark k={statusKey(key)} tab /> : <span className="rqp-st-ic is-all" dangerouslySetInnerHTML={{ __html: STI_ALL }} />}
                <span className="rqp-fpop-l">{label}</span>
                <span className="rqp-fpop-n">{n}</span>
                <span className="rqp-fpop-ck">{only === key ? TICK : null}</span>
              </button>
            ))}
          </div>
        </Popover>
      )}
    </>
  )
}

const STI_ALL =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r=".6" fill="currentColor"/><circle cx="4" cy="12" r=".6" fill="currentColor"/><circle cx="4" cy="18" r=".6" fill="currentColor"/></svg>'
/** The key the assignee filter files a thread under: who has it, or nobody. */
const NONE = '__none'
const whoKey = (c: CommentRow) => c.assignee?.trim() || (c.assignee_name ? `name:${c.assignee_name}` : NONE)

/**
 * Who it's with: several at once, with search — the prototype's `wBtn` and `whoPop`
 * (`rqp-cp-who`, `rqp-fpop rqp-wp`). A filter on what is already on screen; it writes nothing.
 */
export function AssigneeFilter({
  comments,
  people,
  chosen,
  onChosen,
}: {
  /** the threads on this document, already narrowed to the status chosen */
  comments: CommentRow[]
  people: People
  chosen: Set<string>
  onChosen: (next: Set<string>) => void
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  const [q, setQ] = useState('')
  const meKey = meOf(people) || null
  const labelOf = (key: string) => {
    if (key === NONE) return 'Not assigned'
    if (key === meKey) return 'You'
    const c = comments.find((x) => whoKey(x) === key)
    return (c && assigneeLabel(people, c)) ?? 'someone'
  }
  const keys = [...new Set(comments.map(whoKey))]
  const others = keys.filter((k) => k !== NONE && k !== meKey).sort((a, b) => labelOf(a).localeCompare(labelOf(b)))
  const rows = [...(meKey ? [meKey] : []), ...others, ...(keys.includes(NONE) ? [NONE] : [])].map((key) => ({
    key,
    label: labelOf(key),
    n: comments.filter((c) => whoKey(c) === key).length,
  }))
  const term = q.trim().toLowerCase()
  const shown = rows.filter((r) => !term || r.label.toLowerCase().includes(term))
  const picked = [...chosen]
  const first = (k: string) => labelOf(k).split(' ')[0]
  const label = !picked.length
    ? 'All assignees'
    : picked.length === 1
      ? first(picked[0]!)
      : picked.length === 2
        ? picked.map(first).join(', ')
        : `${first(picked[0]!)}, ${first(picked[1]!)} +${picked.length - 2}`
  const flip = (key: string) => {
    const next = new Set(chosen)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    onChosen(next)
  }
  const face = (key: string) =>
    key === NONE ? (
      <span className="rqp-st-ic is-all" dangerouslySetInnerHTML={{ __html: STI.open }} />
    ) : (
      <Face name={labelOf(key) === 'You' ? myName(people) : labelOf(key)} className="pb-av rqp-fpop-av" />
    )

  return (
    <>
      <button
        className={`rqp-cp-f rqp-cp-who${chosen.size ? ' is-set' : ''}`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={!!anchor}
        aria-label={chosen.size ? `Assignees: ${label}` : 'All assignees'}
        title={chosen.size ? 'Assignees' : 'All assignees'}
        onClick={(e) => {
          setQ('')
          toggle(e)
        }}
      >
        {picked.length ? (
          <span className="rqp-wp-stack">
            {picked.slice(0, 3).map((k) => (
              <Fragment key={k}>{face(k)}</Fragment>
            ))}
          </span>
        ) : (
          <span className="rqp-cp-who-ic">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="9" r="3.2" />
              <path d="M6.5 18.5a5.5 5.5 0 0 1 11 0" />
            </svg>
          </span>
        )}
        {picked.length ? label : null}
        <span className="rqp-cp-fc">{CHEV12}</span>
      </button>
      {anchor && (
        <Popover anchor={anchor} onClose={close} className="rqp-fpop rqp-wp" label="Assignees" alignRight>
          <label className="rqp-wp-q">
            <span>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4-4" />
              </svg>
            </span>
            <input
              type="search"
              placeholder="Search assignees"
              aria-label="Search assignees"
              autoComplete="off"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
          <div className="rqp-wp-list" role="listbox" aria-multiselectable="true">
            {!term && (
              <button
                className={`rqp-wp-r${!chosen.size ? ' is-on' : ''}`}
                type="button"
                role="option"
                aria-selected={!chosen.size}
                onClick={() => onChosen(new Set())}
              >
                <span className="rqp-wp-cb">{TICK10}</span>
                <span className="rqp-fpop-l">All assignees</span>
                <span className="rqp-fpop-n">{comments.length}</span>
              </button>
            )}
            {shown.length ? (
              shown.map((r) => (
                <button
                  key={r.key}
                  className={`rqp-wp-r${chosen.has(r.key) ? ' is-on' : ''}`}
                  type="button"
                  role="option"
                  aria-selected={chosen.has(r.key)}
                  onClick={() => flip(r.key)}
                >
                  <span className="rqp-wp-cb">{TICK10}</span>
                  {face(r.key)}
                  <span className="rqp-fpop-l">
                    {r.key === meKey ? myName(people) : r.label}
                    {r.key === meKey ? <span className="rqp-wp-you"> (you)</span> : null}
                  </span>
                  <span className="rqp-fpop-n">{r.n}</span>
                </button>
              ))
            ) : (
              <div className="rqp-wp-none">No one matches “{q.trim()}”</div>
            )}
          </div>
        </Popover>
      )}
    </>
  )
}

const TAB_ICONS = {
  playbook:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 4v16"/><path d="M12.5 8.5h4M12.5 12h4M12.5 15.5h2.5"/></svg>',
  comments:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4.5 19.5l1.3-4.6A7.5 7.5 0 1 1 20 11.5z"/></svg>',
}

/**
 * The tabs under a document's side pane: Playbook, Ask Clavia, Comments (modules-work.js
 * `rqp-cp-tabs`). Playbook runs the Word add-in's Playbook review on the document (LB-551) and
 * is the legal side's only: someone not legal is not shown it at all
 * (legal-document.run-playbook.r.the-tab-for-non-legal). Ask Clavia is drawn turned off with its
 * reason (legal-document.ask-in-pane.r.the-tab-for-non-legal; for the legal side, until LB-552).
 */
export type SidePane = 'comments' | 'playbook' | 'ask'

export const ASK_NOT_LEGAL = 'Only the legal team asks Clavia about a document.'
export const ASK_NOT_YET = 'Ask Clavia is not on request documents yet.'

export function PaneTabs({
  pane = 'comments',
  onPane,
  playbook = false,
  ask = false,
  askWhy = ASK_NOT_LEGAL,
}: {
  pane?: SidePane
  onPane?: (pane: SidePane) => void
  /** draw the Playbook tab (the legal side, on a document it can review) */
  playbook?: boolean
  /** Ask Clavia is open to this person (the legal side, LB-553); otherwise drawn off with `askWhy` */
  ask?: boolean
  askWhy?: string
}) {
  return (
    <div className="rqp-cp-tabs" role="tablist">
      {playbook && (
        <button type="button" role="tab" aria-selected={pane === 'playbook'} onClick={() => onPane?.('playbook')}>
          <span dangerouslySetInnerHTML={{ __html: TAB_ICONS.playbook }} />
          Playbook
        </button>
      )}
      {ask ? (
        <button type="button" role="tab" aria-selected={pane === 'ask'} onClick={() => onPane?.('ask')}>
          <ClaviaQuill tone="paper" className="rqp-tab-q" />
          Ask Clavia
        </button>
      ) : (
        <button type="button" role="tab" aria-selected={false} disabled title={askWhy}>
          <ClaviaQuill tone="paper" className="rqp-tab-q" />
          Ask Clavia
        </button>
      )}
      <button type="button" role="tab" aria-selected={pane === 'comments'} onClick={() => onPane?.('comments')}>
        <span dangerouslySetInnerHTML={{ __html: TAB_ICONS.comments }} />
        Comments
      </button>
    </div>
  )
}

/* ── the pane ──────────────────────────────────────────────────────────────── */

/** A comment being written: on selected words, or on the version as a whole. */
export interface CommentDraft {
  /** the words, or `null` for a comment on the version as a whole */
  quote: string | null
}

export function CommentsPane({
  documentId,
  version,
  comments,
  loading,
  people,
  pageRef,
  scrollRef,
  /** the version's rendered text — '' when there is none, which is the honest value */
  text,
  /** false when the version has no text to select: a PDF-only version */
  anchorable,
  draft,
  onDraft,
  error,
  tab,
  wordVersion,
  request,
  playbook,
  ask,
  writing = COMMENT_WRITING,
}: {
  documentId: string
  version: number
  comments: CommentRow[]
  loading: boolean
  people: People
  pageRef: React.RefObject<HTMLElement | null>
  scrollRef: React.RefObject<HTMLElement | null>
  text: string
  anchorable: boolean
  draft: CommentDraft | null
  onDraft: (draft: CommentDraft | null) => void
  /** the gated read refused or failed: the pane says so instead of "No comments yet" */
  error?: string
  /** kept for the request page; the pane closes from the document bar's Comments button, as in the prototype */
  onClose?: () => void
  /**
   * Drawn as the request's Comments tab (proto src/modules-work.js:3462 `tabMode`): `head` is
   * the document switcher in place of the pane's title, the filters sit beside it, there is no
   * + Comment and no Playbook · Ask · Comments bar, and opening a thread also asks the page to
   * show it in the document (`onOpenComment`).
   */
  tab?: { head: React.ReactNode; onOpenComment: (comment: CommentRow) => void }
  /**
   * The version the document's Word file holds while it is open in Word (its live editor session,
   * `wordVersionOf`); absent when nobody has it open. A resolve of a thread on that version says
   * Word shows it once everyone has closed the document (LB-433, `statusSavedMessage`).
   */
  wordVersion?: number
  /**
   * The request the document is on: who its deal team is, for the "Add to the deal team?" step
   * (LB-523). Absent, nothing is asked and the send goes as it is.
   */
  request?: DealTeamRequest
  /**
   * The Playbook tab's screen (LB-551): the shared Playbook review on this document. Left out for
   * someone not legal, who is not shown the tab.
   */
  playbook?: React.ReactNode
  /** The Ask Clavia tab's screen (LB-553); left out for someone not legal, who sees the tab off. */
  ask?: React.ReactNode
  /**
   * Whether anyone may write here (./commentWriting, COMMENT_WRITING). Off (Phase 1): the threads
   * are read only: no new comment, reply, @mention, resolve, reopen, edit, delete or reassign. The
   * replies, the names and the filters are drawn as before.
   */
  writing?: boolean
}) {
  const { changeComment } = useChangeComment()
  // which of the side pane's tabs is open; a document opens on its comments
  const [pane, setPane] = useState<SidePane>('comments')
  const refresh = useRefresh()
  // One gate per control that calls out (dec.2026-10-29.one-call-at-a-time-per-control).
  // Three, not one: a resolve must not be dropped because someone is mid-reply elsewhere.
  const postGate = useOneAtATime()
  const replyGate = useOneAtATime()
  const statusGate = useOneAtATime()
  const editGate = useOneAtATime()
  // Who is reading, from the session: the Legal side (the Legal access role, `legalAccess`) may
  // start, reply to and resolve any thread; anyone else only what mentions them or what they
  // wrote. Until the session's roles and the settings' `legalAccess` are in, it is not known, so
  // no copy meant for either side is shown.
  const legal = isLegalUser(people.me)
  const rolesKnown = !people.me.loading
  const meId = meOf(people)
  // the thread waiting on "Delete thread?" — a dialog, because nothing brings it back
  const [deleting, setDeleting] = useState<CommentRow | null>(null)
  // the reply waiting on "Delete reply?" — asked first too: nothing brings a deleted reply back
  const [deletingReply, setDeletingReply] = useState<{ comment: CommentRow; replyId: string } | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [only, setOnly] = useState<CommentStatus | null>(null)
  const [withWho, setWithWho] = useState<Set<string>>(() => new Set())

  // Beside a document the pane holds the version on screen and nothing else: no other
  // version's threads and no "On other versions" line (LB-441). The Comments tab still lists
  // the document's every version, as it did.
  const inTab = !!tab
  const { here, elsewhere } = useMemo(() => {
    const split = splitCommentsByVersion(comments, documentId, version, text)
    return inTab ? split : { here: split.here, elsewhere: [] }
  }, [comments, documentId, version, text, inTab])
  const focused = comments.find((c) => c.id === focusId)
  // Marked only when the thread belongs to the version ON SCREEN — a comment is never
  // re-anchored to another version — and only when that version has text at all. On a
  // PDF-only version the page holds the pane's own "Download it to read it" sentence, which
  // is not the document and must never be searched for somebody's quote.
  const markedQuote =
    anchorable && focused && focused.version === version && focused.document === documentId
      ? focused.quote
      : undefined
  // A .docx or the live editor draws after this runs: the hook paints again as the page fills
  // (LB-591). The words are brought into view once per thread opened, never while typing.
  useQuoteHighlight(FOCUS_HIGHLIGHT, pageRef, markedQuote, `${focusId}:${documentId}:${version}`, scrollRef)

  // The draft's own words stay marked while it is being written, so it is obvious what the
  // comment will be about. A second registry name, so it does not fight the focus highlight.
  // Never scrolled to: the reader has just selected them.
  useQuoteHighlight(DRAFT_HIGHLIGHT, pageRef, draft?.quote ?? undefined, null, scrollRef)

  const after = () => refresh(ENTITY.legalComment, ENTITY.legalActivity, ENTITY.legalRequest)
  // a comment written from this document's Playbook or Ask tab (Apply with comment, LB-556) is
  // read again here at once, as one written in this pane is
  useEffect(() => onDocumentWrite(documentId, () => refresh(ENTITY.legalComment)), [documentId, refresh])

  // A send that names somebody off the deal team asks first (LB-523, `useDealTeamStep`).
  const dealTeam = useDealTeamStep(request, legal)
  // A Word tag of someone off the deal team asks legal to add them, on the thread itself (./wordTagPrompt).
  // Legal admins and the request's assignee only, once the session's roles are in (`asksAboutWordTags`);
  // another lawyer reads the thread with no prompt. It is shown whether or not writing is on.
  const dismissedWordTags = useDismissedWordTags(meId)
  const wordTagNotice = (comment: CommentRow) => {
    if (!request) return undefined
    const outside = wordTagsToAsk({ ...people.me, rolesKnown }, comment, request, dismissedWordTags, people.users)
    return outside.length ? <WordTagPrompt commentId={comment.id} requestId={request.id} outside={outside} userId={meId} /> : undefined
  }
  const throughDealTeam = dealTeam.through

  const post = (body: string, assignTo: { userId: string; name: string } | null, mentions: Mention[]) =>
    throughDealTeam(commentNamed(mentions, assignTo, people.users, { legal }), 'post', () => postNow(body, assignTo, mentions))

  const postNow = async (body: string, assignTo: { userId: string; name: string } | null, mentions: Mention[]) =>
    (await postGate.run(async () => {
      try {
        const result = await changeComment({
          op: 'add',
          documentId,
          // An INTEGER, and ALWAYS SENT: left out, the automation anchors the comment to the
          // document's current version, so a comment made while reading v2 of a four-version
          // document would land on v4.
          version,
          // Left out for a comment on the version as a whole — the only kind a version with
          // no text can carry. `only` drops it, so nothing stores an empty anchor.
          quote: draft?.quote ?? undefined,
          text: body,
          // Only the people still named in the words that are being sent — `keptMentions` has
          // already dropped anyone picked and then edited back out. `only` drops the key when
          // the list is empty, so a comment naming nobody sends no `mentions` at all rather
          // than an empty one.
          mentions: mentions.length ? mentions : undefined,
          // the only thing that hands the thread over (LB-282): a mention alone assigns nobody
          assignTo: assignTo ?? undefined,
        })
        after()
        onDraft(null)
        if (result.commentId) setFocusId(result.commentId)
        // WHO HAS IT is `assignTo` alone: since LB-282 Change Comment no longer gives the thread
        // to the first mention, so naming someone without ticking Assign to hands it to nobody,
        // and the toast must not say otherwise.
        toast.success(assignTo ? `Comment added, and it is with ${assignTo.name}.` : 'Comment added.')
        return true
      } catch (failure) {
        // The gate is released by `run`'s own `finally`, so the draft survives a refusal and
        // the words are not lost.
        toast.error(failureMessage(failure, 'This comment could not be added.'))
        return false
      }
    })) ?? false

  // A Legal writer's tags go with the reply and join the thread's mentions (LB-523,
  // legal-comment.r.a-tag-in-legals-reply-is-a-mention); a Non-Legal writer's stay words.
  const reply = (comment: CommentRow) => (body: string, assignTo: { userId: string; name: string } | null, tagged: Mention[]) =>
    throughDealTeam(commentNamed(tagged, assignTo, people.users, { legal }, comment.owner_user_id), 'post', async () =>
      (await replyGate.run(async () => {
        try {
          await changeComment({
            op: 'reply',
            commentId: comment.id,
            text: body,
            mentions: replyMentions(tagged, { legal }),
            assignTo: assignTo ?? undefined,
          })
          after()
          toast.success(assignTo ? `Replied, and it is with ${assignTo.name}.` : 'Replied.')
          return true
        } catch (failure) {
          toast.error(failureMessage(failure, 'This reply could not be posted.'))
          return false
        }
      })) ?? false,
    )

  /**
   * Resolve and reopen, each with the other as its Undo.
   *
   * A TOAST WITH UNDO, not a dialog: both are exactly reversible by one call, and this repo's
   * rule is that a dialog is for what cannot be taken back. The Undo is deliberately NOT
   * gated — the gate is held by the call that produced the toast, and gating the Undo on the
   * same one would drop it.
   */
  const setStatus = (comment: CommentRow, to: 'resolve' | 'reopen') =>
    void statusGate.run(async () => {
      // the Undo puts back the status the thread HAD, as the prototype does (`c.status = was`):
      // a replied thread resolved and undone is replied again, not open. It goes through the
      // opposite op first, because only resolve and reopen write the line Activity shows;
      // `status` writes none
      const back = to === 'resolve' ? 'reopen' : 'resolve'
      const was = comment.status
      try {
        await changeComment({ op: to, commentId: comment.id })
        after()
        if (to === 'resolve' && focusId === comment.id) setFocusId(null)
        toast.success(statusSavedMessage(to, heldByWord(comment.version, wordVersion)), {
          duration: 10000,
          action: {
            label: 'Undo',
            onClick: () => {
              void (async () => {
                try {
                  await changeComment({ op: back, commentId: comment.id })
                  if (was === 'replied') await changeComment({ op: 'status', commentId: comment.id, status: was })
                } catch (failure) {
                  toast.error(failureMessage(failure, 'That could not be undone.'))
                } finally {
                  // read again either way: a reopen that went through before the status step
                  // failed has still changed the thread
                  after()
                }
              })()
            },
          },
        })
      } catch (failure) {
        toast.error(
          failureMessage(failure, to === 'resolve' ? 'This thread could not be resolved.' : 'This thread could not be reopened.'),
        )
      }
    })

  /**
   * Rewriting your own words. The automation refuses anyone but the author (`only its author
   * can edit a comment` / `can change a reply`), and the card only offers it to the author, so
   * a refusal here means the screen and the store disagree — it is shown, not swallowed.
   * Resolves `true` when the words were kept, so the box closes only then and a refused edit
   * keeps what was typed.
   */
  const edit = (comment: CommentRow, replyId: string | null, body: string, mentions: Mention[] = []) =>
    new Promise<boolean>((done) => {
      void editGate
        .run(async () => {
          try {
            await changeComment(
              replyId
                ? { op: 'editReply', commentId: comment.id, replyId, text: body }
                : // A name the edit adds becomes a mention (LB-434,
                  // legal-comment.r.a-name-an-edit-adds-is-a-mention). `editMentions` sends the
                  // names still in the words; one the comment already has is harmless, and one
                  // left out is NOT removed (r.a-name-an-edit-takes-out-stays-mentioned). An
                  // empty list sends no key at all, as `post` does.
                  { op: 'edit', commentId: comment.id, text: body, mentions: mentions.length ? mentions : undefined },
            )
            after()
            toast.success(replyId ? 'Reply edited.' : 'Comment edited.')
            done(true)
          } catch (failure) {
            toast.error(failureMessage(failure, replyId ? 'This reply could not be edited.' : 'This comment could not be edited.'))
            done(false)
          }
        })
        // a second press while one is on its way is dropped by the gate: nothing was kept
        .then(() => done(false))
    })

  /**
   * Deleting a thread. `op: 'delete'` marks the row removed and keeps every word stored
   * (legal-comment.r.a-deleted-thread-is-kept-and-hidden), and NOTHING clears that mark — so
   * there is no Undo to offer, and it is asked first, as this file does for anything that
   * cannot be taken back.
   */
  const remove = (comment: CommentRow) =>
    void editGate.run(async () => {
      try {
        await changeComment({ op: 'delete', commentId: comment.id })
        after()
        if (focusId === comment.id) setFocusId(null)
        toast.success('Thread deleted.')
      } catch (failure) {
        toast.error(failureMessage(failure, 'This thread could not be deleted.'))
      }
    })

  /**
   * Deleting a reply (LB-278, decided by Sujal Aggarwal 2026-11-02). `op: 'deleteReply'` marks
   * the reply `deleted` and keeps its words, as a thread's delete does; the reader then drops it
   * (`shownReplies`), so the refresh takes it off the card. Nothing clears the mark, so it is
   * asked first and there is no Undo. Only its author is offered it (`only its author can
   * change a reply`); a refusal — or `no such reply` when it was already deleted — is shown.
   */
  const removeReply = (comment: CommentRow, replyId: string) =>
    void editGate.run(async () => {
      try {
        await changeComment({ op: 'deleteReply', commentId: comment.id, replyId })
        after()
        toast.success('Reply deleted.')
      } catch (failure) {
        toast.error(failureMessage(failure, 'This reply could not be deleted.'))
      }
    })

  /**
   * Hand a thread to someone, or to nobody, with Undo (proto `reassign`, src/modules-work.js:3569).
   * The Undo puts back whoever had it — nobody included — and is not gated: the gate is still
   * held by the call that raised the toast.
   */
  const reassign = (comment: CommentRow, to: { userId: string; name: string } | null) =>
    void throughDealTeam(commentNamed([], to, people.users, { legal }, comment.owner_user_id), 'assign', () => reassignNow(comment, to))

  const reassignNow = async (comment: CommentRow, to: { userId: string; name: string } | null) =>
    (await statusGate.run(async () => {
      const had = comment.assignee?.trim()
      const back = had ? { userId: had, name: assigneeLabel(people, comment) ?? '' } : undefined
      try {
        await changeComment({ op: 'assign', commentId: comment.id, assignTo: to ?? undefined })
        after()
        toast.success(to ? `Assigned to ${isMe(people, to.userId) ? 'you' : to.name}` : 'Unassigned', {
          duration: 10000,
          action: {
            label: 'Undo',
            onClick: () => {
              void (async () => {
                try {
                  await changeComment({ op: 'assign', commentId: comment.id, assignTo: back })
                  after()
                } catch (failure) {
                  toast.error(failureMessage(failure, 'That could not be undone.'))
                }
              })()
            },
          },
        })
        return true
      } catch (failure) {
        toast.error(failureMessage(failure, 'This thread could not be reassigned.'))
        return false
      }
    })) ?? false

  // This document's threads only — the counts have to agree with the list underneath them,
  // and `comments` is the whole request.
  const onThisDoc = useMemo(() => [...here, ...elsewhere], [here, elsewhere])
  // The two filters, as in the prototype: who it's with, then where it stands. The tab counts
  // follow the assignee filter; the assignee counts follow the status tab.
  const whoPass = (c: CommentRow) => !withWho.size || withWho.has(whoKey(c))
  const counts = commentCounts(onThisDoc.filter(whoPass))
  const inStatus = onThisDoc.filter((c) => !only || c.status === only)
  const shown = (list: CommentRow[]) => list.filter((c) => (!only || c.status === only) && whoPass(c))
  const visibleHere = shown(here)
  const visibleElsewhere = shown(elsewhere)
  const total = onThisDoc.length

  const card = (comment: CommentRow, isElsewhere: boolean) => (
    <CommentCard
      key={comment.id}
      comment={comment}
      people={people}
      open={focusId === comment.id}
      elsewhere={isElsewhere}
      replying={replyGate.busy}
      changingStatus={statusGate.busy}
      onOpen={() => {
        setFocusId(comment.id)
        tab?.onOpenComment(comment)
      }}
      onReply={reply(comment)}
      onResolve={() => setStatus(comment, 'resolve')}
      onReopen={() => setStatus(comment, 'reopen')}
      editing={editGate.busy}
      // read only while writing is off (Phase 1): no handler, so no Edit, Delete or reassign is offered
      {...(writing
        ? {
            onReassign: (to: { userId: string; name: string } | null) => reassign(comment, to),
            onEdit: (body: string, named: Mention[]) => edit(comment, null, body, named),
            onEditReply: (replyId: string, body: string) => edit(comment, replyId, body),
            onDelete: () => setDeleting(comment),
            onDeleteReply: (replyId: string) => setDeletingReply({ comment, replyId }),
          }
        : {})}
      {...commentRights(comment, legal, meId, writing)}
      replyTags={legal}
      notice={wordTagNotice(comment)}
    />
  )

  // Only legal starts a thread (`only legal can start a comment thread`).
  const draftCard = mayStartComment(legal, writing) && draft && (
    <div className="wd-card is-on is-draft">
      <div className="wd-top">
        <Face name={myName(people)} className="pb-av wd-av" />
        <div className="wd-mh">
          <b>You</b>
        </div>
        <span className="pb-grow" />
        <button
          className="wd-dots wd-draft-x"
          type="button"
          aria-label="Discard this comment"
          title="Discard"
          onClick={() => onDraft(null)}
        >
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div className="wd-draft-box">
        <Composer
          placeholder="@mention or comment"
          label="Comment"
          sendLabel="Comment"
          busy={postGate.busy}
          people={people}
          storesMentions
          onSend={post}
          autoFocus
        />
      </div>
    </div>
  )

  const confirms = (
    <>
      {deleting && (
        <ClaviaConfirm
          title="Delete Thread"
          lead={
            deleting.replies.length
              ? `This comment and its ${plural(deleting.replies.length, 'reply', 'replies')} stop showing for everyone on this request. It cannot be brought back.`
              : 'This comment stops showing for everyone on this request. It cannot be brought back.'
          }
          action="Delete"
          disabled={editGate.busy}
          onConfirm={() => remove(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
      {deletingReply && (
        <ClaviaConfirm
          title="Delete Reply"
          lead="This reply stops showing for everyone on this request. It cannot be brought back."
          action="Delete"
          disabled={editGate.busy}
          onConfirm={() => removeReply(deletingReply.comment, deletingReply.replyId)}
          onClose={() => setDeletingReply(null)}
        />
      )}
      {dealTeam.dialog}
    </>
  )

  const noMatch = withWho.size
    ? 'No threads match these filters.'
    : only === 'open'
      ? 'No open threads.'
      : only === 'replied'
        ? 'No replied threads.'
        : 'No resolved threads.'

  if (tab) {
    return (
      <aside className="rqp-cpanel rqp-cpanel--tab" aria-label="Comments">
        {/* the Comments tab header is one unit: the document on the left, its two filters
            grouped on the right (proto src/modules-work.js:3826) */}
        <div className="rqp-cp-tools">
          <div className="rqp-cp-row rqp-cp-row1">
            {tab.head}
            <span className="pb-grow" />
            {total > 0 && (
              <span className="rqp-cp-fg">
                <StatusMenu threads={onThisDoc.filter(whoPass)} only={only} onOnly={setOnly} />
                <AssigneeFilter comments={inStatus} people={people} chosen={withWho} onChosen={setWithWho} />
              </span>
            )}
          </div>
        </div>
        <div className="rqp-cp-list">
          {visibleHere.map((c) => card(c, false))}
          {visibleElsewhere.length > 0 && (
            <>
              <div className="rqp-cp-sec">On other versions</div>
              {visibleElsewhere.map((c) => card(c, true))}
            </>
          )}
          {loading && !error && total === 0 && <RingNote label="Loading the comments…" />}
          {error && total === 0 && <p className="rqp-cp-none">The comments could not be loaded: {error}</p>}
          {!loading && !error && !rolesKnown && total === 0 && <RingNote label="Loading the comments…" />}
          {!loading && !error && rolesKnown && total === 0 && <CommentsEmpty anchorable={anchorable} canStart={mayStartComment(legal, writing)} writing={writing} />}
          {total > 0 && visibleHere.length === 0 && visibleElsewhere.length === 0 && <p className="rqp-cp-none">{noMatch}</p>}
        </div>
        {confirms}
      </aside>
    )
  }

  const tabs = <PaneTabs pane={pane} onPane={setPane} playbook={Boolean(playbook)} ask={Boolean(ask)} askWhy={legal ? ASK_NOT_YET : ASK_NOT_LEGAL} />
  if (pane === 'playbook' && playbook) {
    return (
      <aside className="rqp-cpanel rqp-cpanel--playbook" aria-label="Playbook">
        <div className="rqp-cp-review">{playbook}</div>
        {tabs}
      </aside>
    )
  }
  if (pane === 'ask' && ask) {
    return (
      <aside className="rqp-cpanel rqp-cpanel--playbook rqp-cpanel--ask" aria-label="Ask Clavia">
        <div className="rqp-cp-review">{ask}</div>
        {tabs}
      </aside>
    )
  }

  return (
    <aside className="rqp-cpanel" aria-label="Comments">
      <div className="rqp-cp-head">
        <b>Comments</b>
        <span className="pb-grow" />
        {mayStartComment(legal, writing) && (
        <button
          className="rqp-cp-add"
          type="button"
          // A comment on the version as a whole. This is the ONLY way in on a version with no
          // text, and the second way in everywhere else.
          onClick={() => {
            setFocusId(null)
            onDraft({ quote: null })
          }}
        >
          <span>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 6v12M6 12h12" />
            </svg>
          </span>
          Comment
        </button>
        )}
      </div>

      {total > 0 && (
        <StatusFilter counts={counts} only={only} onOnly={setOnly}>
          <AssigneeFilter comments={inStatus} people={people} chosen={withWho} onChosen={setWithWho} />
        </StatusFilter>
      )}

      <div className="rqp-cp-list">
        {/* A draft on selected words goes to the top, beside the words; a draft on the version
            as a whole goes to the foot, where the + Comment button that started it is not. */}
        {draft?.quote ? draftCard : null}
        {visibleHere.map((c) => card(c, false))}
        {visibleElsewhere.length > 0 && (
          <>
            <div className="rqp-cp-sec">On other versions</div>
            {visibleElsewhere.map((c) => card(c, true))}
          </>
        )}
        {draft && !draft.quote ? draftCard : null}

        {loading && !error && total === 0 && <RingNote label="Loading the comments…" />}
        {/* the empty state steps aside while a first comment is being written */}
        {error && total === 0 && <p className="rqp-cp-none">The comments could not be loaded: {error}</p>}
        {!loading && !error && !rolesKnown && total === 0 && !draftCard && <RingNote label="Loading the comments…" />}
        {!loading && !error && rolesKnown && total === 0 && !draftCard && <CommentsEmpty anchorable={anchorable} canStart={mayStartComment(legal, writing)} writing={writing} />}
        {total > 0 && visibleHere.length === 0 && visibleElsewhere.length === 0 && <p className="rqp-cp-none">{noMatch}</p>}
      </div>

      {tabs}
      {confirms}
    </aside>
  )
}

export { useSelectionComment, SelectionButton }
export type { Selected }
