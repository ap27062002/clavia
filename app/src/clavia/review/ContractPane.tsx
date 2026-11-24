import { Fragment, useMemo, type ReactNode } from 'react'
import type { ClauseSegment, ContractVersionRow, ReviewClauseRow } from '@/data'
import { ClauseNoteComposer, ClauseNotesColumn } from './ClauseNotes'
import type { ClauseNotes, NoteAudience } from './noteAudience'

// The contract as Review reads it (LB-40). Two sources, in this order:
//
//   1. The newest counterparty version of the contract's documents: its `content` is the
//      full text as HTML blocks (h1/h2/p, with del/ins tracked changes and mark blanks).
//      Rendered through a short allow-list, never as raw HTML — the text came from
//      someone else's paper.
//   2. With no version text, the review clauses themselves, by n: each heading, then
//      their edit as tracked changes (`segments`), or the clause's text.

const DEL = 'bg-[var(--destructive-subtle)] text-[var(--destructive-subtle-foreground)] no-underline'
const INS = 'bg-[var(--success-subtle)] text-[var(--success-subtle-foreground)] no-underline'

/** One DOM node as React, keeping only the tags a contract version uses. */
function renderNode(node: ChildNode, key: number): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent
  if (node.nodeType !== Node.ELEMENT_NODE) return null
  const el = node as Element
  const children = Array.from(el.childNodes).map(renderNode)
  switch (el.tagName.toLowerCase()) {
    case 'h1':
    case 'h2':
    case 'h3':
      return (
        <h3 key={key} className="mt-6 mb-1 text-[15px] font-semibold">
          {children}
        </h3>
      )
    case 'p':
    case 'li':
      return (
        <p key={key} className="mb-3">
          {children}
        </p>
      )
    case 'del':
    case 's':
      return (
        <del key={key} className={DEL}>
          {children}
        </del>
      )
    case 'ins':
      return (
        <ins key={key} className={INS}>
          {children}
        </ins>
      )
    case 'mark':
      return (
        <mark key={key} className="bg-[var(--cv-accent)]/20">
          {children}
        </mark>
      )
    case 'b':
    case 'strong':
      return <b key={key}>{children}</b>
    case 'i':
    case 'em':
      return <i key={key}>{children}</i>
    case 'br':
      return <br key={key} />
    default:
      // any other tag: its text, without the tag
      return <Fragment key={key}>{children}</Fragment>
  }
}

function VersionText({ content }: { content: string }) {
  const nodes = useMemo(() => {
    const doc = new DOMParser().parseFromString(content, 'text/html')
    return Array.from(doc.body.childNodes)
  }, [content])
  return <>{nodes.map((n, i) => (n.nodeType === Node.TEXT_NODE ? <p key={i} className="mb-3 whitespace-pre-wrap">{n.textContent}</p> : renderNode(n, i)))}</>
}

function Segments({ segments }: { segments: ClauseSegment[] }) {
  return (
    <>
      {segments.map((s, i) =>
        s.kind === 'del' ? (
          <del key={i} className={DEL}>
            {s.text}
          </del>
        ) : s.kind === 'ins' ? (
          <ins key={i} className={INS}>
            {s.text}
          </ins>
        ) : (
          <Fragment key={i}>{s.text}</Fragment>
        ),
      )}
    </>
  )
}

/**
 * Everything the margin needs: the notes themselves, which clause is being written on, which
 * note is being edited, and the four things a person can do to one (LB-163).
 *
 * ONE PROP OBJECT rather than nine loose ones, because all of it is the same concern and the
 * pane passes every piece straight through to `ClauseNotesColumn`.
 */
export interface NoteBoard {
  notes: ClauseNotes
  /** the clause whose composer is open, or null */
  composing: string | null
  /** the note being edited in place, or null */
  editingId: string | null
  /** the playbook's wording for a clause, offered in the composer as a chip */
  suggestionFor: (clause: ReviewClauseRow) => string
  onCompose: (clauseKey: string, text: string, audience: NoteAudience) => void
  onComposeCancel: () => void
  onEdit: (id: string) => void
  onEditCancel: () => void
  onEditSave: (clauseKey: string, id: string, text: string, audience: NoteAudience) => void
  onDelete: (clauseKey: string, id: string) => void
}

export default function ContractPane({
  title,
  version,
  clauses,
  board,
}: {
  title: string
  /** the version whose text to show; none falls back to the clauses */
  version?: ContractVersionRow
  clauses: ReviewClauseRow[]
  /** the notes in the margin and what can be done to them */
  board: NoteBoard
}) {
  const byN = useMemo(() => [...clauses].sort((a, b) => a.n - b.n), [clauses])
  const noted = byN.filter((c) => (board.notes[c.clause_key] ?? []).length || board.composing === c.clause_key)

  /**
   * One clause's margin: its notes, with the composer as the last thing in the column when it
   * is open on that clause. The composer sits INSIDE the column so it lines up with the notes
   * above it and needs no measuring — the column is a flex stack and the box is just one more
   * item in it.
   */
  const margin = (c: ReviewClauseRow, stacked: boolean) => {
    const notes = board.notes[c.clause_key] ?? []
    const composing = board.composing === c.clause_key
    if (!notes.length && !composing) return null
    return (
      <ClauseNotesColumn
        notes={notes}
        editingId={board.editingId}
        onEdit={board.onEdit}
        onEditCancel={board.onEditCancel}
        onEditSave={(id, text, audience) => board.onEditSave(c.clause_key, id, text, audience)}
        onDelete={(id) => board.onDelete(c.clause_key, id)}
        stacked={stacked}
        footer={
          composing ? (
            <ClauseNoteComposer
              suggestion={board.suggestionFor(c)}
              onSave={(text, audience) => board.onCompose(c.clause_key, text, audience)}
              onCancel={board.onComposeCancel}
            />
          ) : null
        }
      />
    )
  }

  return (
    <div className="cv-serif mx-auto max-w-xl px-8 py-8 text-[14.5px] leading-7 text-[var(--cv-text)]">
      <h2 className="mb-1 text-base font-semibold">{title}</h2>
      {version && (
        <p className="mb-6 font-sans text-xs text-[var(--cv-text-soft)]">
          {[version.name || version.file_name, version.number ? `v${version.number}` : null, version.by_label]
            .filter(Boolean)
            .join(' · ')}
        </p>
      )}

      {version?.content ? (
        <>
          {/* The document's own text is one block, so a clause has no paragraph here to sit
              beside: the notes are stacked above it, each under the clause it is about. */}
          {noted.length > 0 && (
            <div className="mb-6 flex flex-col gap-3">
              {noted.map((c) => (
                <div key={c.clause_key}>
                  <p className="mb-1 font-sans text-[11px] font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">
                    {c.heading}
                  </p>
                  {margin(c, true)}
                </div>
              ))}
            </div>
          )}
          <VersionText content={version.content} />
        </>
      ) : byN.length === 0 ? (
        <p className="font-sans text-sm text-[var(--cv-text-soft)]">
          This contract has no text to show yet. Its counterparty version is read from its documents, and none has text.
        </p>
      ) : (
        byN.map((c) => {
          const theirs = c.text || c.their_text
          return (
            <div key={c.clause_key} className="relative mb-6">
              <h3 className="mb-1 text-[15px] font-semibold">{c.heading}</h3>
              {c.segments && c.segments.length > 0 ? (
                <p>
                  <Segments segments={c.segments} />
                </p>
              ) : theirs ? (
                <p className="whitespace-pre-wrap">{theirs}</p>
              ) : (
                <p className="font-sans text-sm text-[var(--cv-text-soft)] italic">Not in this contract.</p>
              )}
              {margin(c, false)}
            </div>
          )
        })
      )}
    </div>
  )
}
