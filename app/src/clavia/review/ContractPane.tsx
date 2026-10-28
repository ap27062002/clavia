import { Fragment, useMemo, type ReactNode } from 'react'
import type { ClauseSegment, ContractVersionRow, ReviewClauseRow } from '@/data'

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
        <mark key={key} className="bg-[var(--cv-gold)]/20">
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

export default function ContractPane({
  title,
  version,
  clauses,
  marginNotes,
}: {
  title: string
  /** the version whose text to show; none falls back to the clauses */
  version?: ContractVersionRow
  clauses: ReviewClauseRow[]
  /** clause_key → the note a person added on it */
  marginNotes: Record<string, string>
}) {
  const byN = useMemo(() => [...clauses].sort((a, b) => a.n - b.n), [clauses])
  const noted = byN.filter((c) => marginNotes[c.clause_key])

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
          {noted.length > 0 && (
            <div className="mb-6 flex flex-col gap-1">
              {noted.map((c) => (
                <div key={c.clause_key} className="rounded-md border border-[var(--cv-gold)]/40 bg-[var(--cv-gold)]/10 px-2 py-1 font-sans text-xs">
                  <b>Margin note on {c.heading}:</b> {marginNotes[c.clause_key]}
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
              {marginNotes[c.clause_key] && (
                <div className="mt-1 rounded-md border border-[var(--cv-gold)]/40 bg-[var(--cv-gold)]/10 px-2 py-1 font-sans text-xs text-[var(--cv-text)]">
                  <b>Margin note:</b> {marginNotes[c.clause_key]}
                </div>
              )}
            </div>
          )
        })
      )}
    </div>
  )
}
