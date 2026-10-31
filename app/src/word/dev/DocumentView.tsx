// The fake document drawn as a page: insertions underlined, deletions struck through, comments
// in the margin, the selection highlighted. Clicking or dragging sets the Word selection; typing
// edits the document. It draws again on every change, whoever made it.

import { type KeyboardEvent, useRef, useSyncExternalStore } from 'react'

import type { FakeDocument } from './fakeWord'
import type { Char, CommentData } from './fakeWord/document'
import { deleteAtCursor, moveCursor, typeText } from './editing'

interface Piece {
  at: number
  text: string
  char: Char
  inComment: boolean
  selected: boolean
  caret: boolean
}

const AUTHOR_COLORS = ['#b91c1c', '#1d4ed8', '#047857', '#7c3aed']

function colorFor(author: string, authors: string[]) {
  const at = authors.indexOf(author)
  return AUTHOR_COLORS[(at < 0 ? authors.length : at) % AUTHOR_COLORS.length]
}

/** One paragraph cut into pieces that each draw the same way. */
function piecesOf(doc: FakeDocument, from: number, mark: number): Piece[] {
  const { start, end } = doc.selection
  const inComment = (at: number) =>
    doc.comments.some((comment) => comment.span.start <= at && at < comment.span.end)
  const pieces: Piece[] = []
  for (let at = from; at <= mark; at++) {
    const char = doc.chars[at]
    const piece = {
      at,
      text: char.ch === '\r' ? '' : char.ch,
      char,
      inComment: inComment(at),
      selected: start < end && at >= start && at < end,
      caret: start === end && at === start,
    }
    const last = pieces[pieces.length - 1]
    const same =
      last &&
      char.ch !== '\r' &&
      last.char.ch !== '\r' &&
      !piece.caret &&
      last.char.ins === char.ins &&
      last.char.del === char.del &&
      last.inComment === piece.inComment &&
      last.selected === piece.selected
    if (same) last.text += piece.text
    else pieces.push(piece)
  }
  return pieces
}

const STYLE_CLASS: Record<string, string> = {
  Title: 'mb-6 text-center text-xl font-semibold tracking-wide',
  'Heading 1': 'mt-5 mb-1 font-semibold',
  Normal: 'mb-3 leading-relaxed',
}

/** Where a DOM selection end sits in the document. */
function positionOf(node: Node | null, offset: number): number | undefined {
  if (!node) return undefined
  if (node.nodeType === Node.TEXT_NODE) {
    const holder = node.parentElement?.closest<HTMLElement>('[data-at]')
    return holder ? Number(holder.dataset.at) + offset : undefined
  }
  const element = node as HTMLElement
  const child = element.childNodes[Math.min(offset, element.childNodes.length - 1)] as HTMLElement | undefined
  const holder = child?.closest?.('[data-at]') ?? element.closest<HTMLElement>('[data-at]')
  if (!(holder instanceof HTMLElement)) return undefined
  return Number(holder.dataset.at) + (offset >= element.childNodes.length ? (holder.textContent?.length ?? 0) : 0)
}

export function DocumentView({ doc, typingAs }: { doc: FakeDocument; typingAs: string }) {
  useSyncExternalStore(doc.subscribe, () => doc.version)
  const page = useRef<HTMLDivElement>(null)

  const authors = [...new Set(doc.changes().map((change) => change.revision.author))]
  const marks: number[] = []
  doc.chars.forEach((char, at) => {
    if (char.ch === '\r') marks.push(at)
  })

  const takeSelection = () => {
    const selection = window.getSelection()
    if (!selection || !selection.rangeCount || !page.current?.contains(selection.anchorNode)) return
    const anchor = positionOf(selection.anchorNode, selection.anchorOffset)
    const focus = positionOf(selection.focusNode, selection.focusOffset)
    if (anchor === undefined || focus === undefined) return
    selection.removeAllRanges()
    doc.setSelection({ start: Math.min(anchor, focus), end: Math.max(anchor, focus) })
    page.current.focus()
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    let handled = true
    if (event.key === 'Backspace') deleteAtCursor(doc, true, typingAs)
    else if (event.key === 'Delete') deleteAtCursor(doc, false, typingAs)
    else if (event.key === 'Enter') typeText(doc, '\r', typingAs)
    else if (event.key === 'ArrowLeft') moveCursor(doc, -1)
    else if (event.key === 'ArrowRight') moveCursor(doc, 1)
    else if (event.key.length === 1) typeText(doc, event.key, typingAs)
    else handled = false
    if (handled) event.preventDefault()
  }

  const comments = [...doc.comments].sort((left, right) => left.span.start - right.span.start)

  return (
    <div className="flex min-h-full justify-center gap-6 px-6 py-8">
      <div
        ref={page}
        tabIndex={0}
        role="textbox"
        aria-multiline="true"
        aria-label="Sample contract"
        onMouseUp={takeSelection}
        onKeyDown={onKeyDown}
        onPaste={(event) => {
          event.preventDefault()
          typeText(doc, event.clipboardData.getData('text/plain'), typingAs)
        }}
        className="w-full max-w-[680px] cursor-text bg-white px-14 py-12 font-serif text-[15px] text-neutral-900 shadow-sm outline-none ring-neutral-300 focus:ring-1"
      >
        {marks.map((mark, index) => {
          const from = index === 0 ? 0 : marks[index - 1] + 1
          const style = doc.chars[mark].style ?? 'Normal'
          return (
            <p key={mark} className={STYLE_CLASS[style] ?? STYLE_CLASS.Normal}>
              {piecesOf(doc, from, mark).map((piece) => (
                <PieceView key={piece.at} piece={piece} authors={authors} />
              ))}
            </p>
          )
        })}
      </div>
      <aside className="hidden w-60 shrink-0 flex-col gap-3 pt-12 lg:flex" aria-label="Comments">
        {comments.map((comment) => (
          <CommentCard key={comment.id} doc={doc} comment={comment} />
        ))}
      </aside>
    </div>
  )
}

function PieceView({ piece, authors }: { piece: Piece; authors: string[] }) {
  const { char } = piece
  const revision = char.del ?? char.ins
  const color = revision ? colorFor(revision.author, authors) : undefined
  const classes = [
    piece.selected ? 'bg-sky-200' : piece.inComment ? 'bg-amber-100' : '',
    char.del ? 'line-through' : '',
    char.ins && !char.del ? 'underline decoration-1 underline-offset-2' : '',
  ].join(' ')
  const title = [
    char.ins ? `Inserted by ${char.ins.author}` : '',
    char.del ? `Deleted by ${char.del.author}` : '',
  ]
    .filter(Boolean)
    .join(', ')
  // a paragraph mark draws as ¶ only when it is a tracked change; otherwise it is an empty spot
  // that still takes the cursor at the end of the line
  const text = char.ch === '\r' ? (revision ? '¶' : '​') : piece.text
  return (
    <>
      {piece.caret && <span className="-mr-px inline-block h-[1.1em] w-px animate-pulse bg-neutral-900 align-text-bottom" />}
      <span data-at={piece.at} className={classes} style={color ? { color } : undefined} title={title || undefined}>
        {text}
      </span>
    </>
  )
}

function CommentCard({ doc, comment }: { doc: FakeDocument; comment: CommentData }) {
  return (
    <button
      type="button"
      onClick={() => doc.setSelection(comment.span)}
      className="rounded-md border border-amber-200 bg-amber-50 p-3 text-left text-xs leading-snug text-neutral-800 hover:border-amber-400"
    >
      <div className="mb-1 font-semibold">{comment.authorName}</div>
      <div>{comment.content}</div>
      {comment.replies.map((reply) => (
        <div key={reply.id} className="mt-2 border-t border-amber-200 pt-2">
          <span className="font-semibold">{reply.authorName}: </span>
          {reply.content}
        </div>
      ))}
      {comment.resolved && <div className="mt-1 text-amber-800">Resolved</div>}
    </button>
  )
}
