// The review table's own screen, at /review-tables/:tableId: the chat column on the left and the
// table in a rounded card on the right (legal-review-chat.open-a-table.r.table-opens-beside-chat-
// chat-left). LB-1989 builds the chat column and this host; the table itself — its toolbar, its
// cells' cards and its footer — is LB-1988, so the grid drawn here is the plainest reading of the
// sample store, enough for a chat change to be seen.
//
// From the list, Open hides the chat and the table takes the room, with Show chat in its header
// bringing it back (…r.from-the-list-open-hides-the-chat); Edit with Chat shows it. A citation's
// press opens the document beside the chat, with ‹ Table returning. Every read and write goes
// through app/src/data/reviewTables.ts, the sample store (no backend: decided by Harshal Kotti,
// 2 Dec 2026).
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  getReviewTable,
  listAnswers,
  listColumns,
  listDocuments,
  listRows,
  maySeeTable,
  reviewTablesVersion,
  sampleCurrentUser,
  subscribeReviewTables,
  type ChatDocument,
  type ReviewTableAnswer,
  type ReviewTableColumn,
  type ReviewTableDocument,
  type ReviewTableRecord,
  type ReviewTableRow,
} from '@/data/reviewTables'
import ReviewTableChat from './ReviewTableChat'
import './reviewTables.css'

/** The book's words for a person who is not on the table (legal-review-chat.open-a-table.t.no-access). */
const NO_ACCESS_WORDS = "You don't have access to this review table. Ask its owner to share it."

/** One paragraph of the opened document, with the cited passage marked. */
function Paragraph({ text, passage, highlight }: { text: string; passage: string; highlight: boolean }) {
  if (!highlight) return <p>{text}</p>
  const at = text.indexOf(passage)
  if (at < 0) return <p>{text}</p>
  return (
    <p className="hlx">
      {text.slice(0, at)}
      <mark>{passage}</mark>
      {text.slice(at + passage.length)}
    </p>
  )
}

/** The document the chat's citation opened, drawn in the table's place. */
function DocumentView({ doc, onBack }: { doc: ChatDocument; onBack: () => void }) {
  return (
    <div className="sx-doc">
      <div className="sx-dh">
        <button className="bk" type="button" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          Table
        </button>
        <b>{doc.name}</b>
        <small>
          {doc.column} · {doc.source}
        </small>
      </div>
      <div className="rvm-doc">
        <article className="rq-paper">
          {doc.paragraphs.map((p, i) => (
            <Paragraph key={i} text={p} passage={doc.passage} highlight={i === doc.highlight} />
          ))}
        </article>
      </div>
    </div>
  )
}

export default function ReviewTablePage() {
  const { tableId = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const me = sampleCurrentUser()
  const version = useSyncExternalStore(subscribeReviewTables, reviewTablesVersion)
  const [table, setTable] = useState<ReviewTableRecord | null | undefined>(undefined)
  const [denied, setDenied] = useState(false)
  const [columns, setColumns] = useState<ReviewTableColumn[]>([])
  const [rows, setRows] = useState<ReviewTableRow[]>([])
  const [documents, setDocuments] = useState<ReviewTableDocument[]>([])
  const [answers, setAnswers] = useState<ReviewTableAnswer[]>([])
  const [doc, setDoc] = useState<ChatDocument | null>(null)
  // Open hides the chat, Edit with Chat shows it (…r.from-the-list-open-hides-the-chat); the chat
  // can then be hidden and shown again on this screen (screen.review-table.show-chat).
  const fromList = (location.state as { chat?: boolean } | null)?.chat === false
  const [chatOpen, setChatOpen] = useState(!fromList)

  const read = useCallback(async () => {
    const t = await getReviewTable(tableId)
    // a person not on the table sees none of it, not even its name
    // (legal-review-chat.open-a-table.r.no-access-says-ask-the-owner)
    if (t && !maySeeTable(tableId, me.id)) {
      setDenied(true)
      setTable(null)
      return
    }
    setDenied(false)
    setTable(t)
    setColumns(t ? await listColumns(tableId) : [])
    setRows(t ? await listRows(tableId) : [])
    setDocuments(t ? await listDocuments(tableId) : [])
    setAnswers(t ? await listAnswers(tableId) : [])
  }, [tableId, me.id])

  useEffect(() => {
    // a new table: the screen shows its loading state until the first read answers
    setTable(undefined)
    setDenied(false)
  }, [tableId])

  // every later change of the store only refreshes what is drawn: the chat column and the ask box
  // stay mounted while a reading ticks and a chat change lands (hp.one-store)
  useEffect(() => {
    void read()
  }, [read, version])

  if (table === undefined) return <div className="rt-create" aria-busy="true" />
  if (denied)
    return (
      <div className="rt-create">
        <p className="rt-cr-sub">{NO_ACCESS_WORDS}</p>
      </div>
    )
  if (table === null)
    return (
      <div className="rt-create">
        <p className="rt-cr-sub">This review table was deleted.</p>
      </div>
    )

  const cell = (row: ReviewTableRow, column: ReviewTableColumn) =>
    answers.find((a) => a.rowId === row.id && a.columnId === column.id)?.value ?? ''
  const documentName = (row: ReviewTableRow) => documents.find((d) => d.id === row.documentId)?.name ?? row.documentId

  const tableCard = (
    <div className="rv" id="rv">
      <header className="pd-top rvh">
        {!chatOpen && (
          <button className="rv-ib" type="button" aria-label="Show chat" data-tip="Show chat" onClick={() => setChatOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 18.5V7a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 7v6.5a2.5 2.5 0 0 1-2.5 2.5H9.2L5 18.5Z" />
            </svg>
          </button>
        )}
        <b className="rv-h2">{table.name}</b>
      </header>
      {/* LB-1988 draws the table itself: its toolbar, each answer's card and its footer. This is the
          plainest grid over the same sample store, so a chat change is seen beside the chat. */}
      <div className="rv-wrap">
        <div className="rt">
          <div className="rt-h">
            <span className="rt-cell rt-nm">Document</span>
            {columns.map((c) => (
              <span className="rt-cell" key={c.id}>
                {c.name}
              </span>
            ))}
          </div>
          {rows.map((r) => (
            <div className="rt-r" key={r.id}>
              <span className="rt-cell rt-nm">{documentName(r)}</span>
              {columns.map((c) => (
                <span className="rt-cell" key={c.id}>
                  {cell(r, c)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <footer className="rv-foot">
        {table.documents} {table.documents === 1 ? 'document' : 'documents'} · {columns.length} columns
      </footer>
    </div>
  )

  return (
    <div className={`rt-page${chatOpen ? ' sxs' : ''}`}>
      <button className="rt-cr-back" type="button" onClick={() => navigate('/review-tables')}>
        Review tables
      </button>
      <div className="rt-split">
        {chatOpen && (
          <ReviewTableChat
            // the box starts holding "About <document>: " while a document is open
            // (feat.review-table-chat "Ask about this document (⌘J)")
            draft={doc ? `About ${doc.name}: ` : ''}
            table={table}
            onClose={() => setChatOpen(false)}
            onOpenDocument={setDoc}
            onTableChanged={() => void read()}
          />
        )}
        <div className="rt-card">{doc ? <DocumentView doc={doc} onBack={() => setDoc(null)} /> : tableCard}</div>
      </div>
    </div>
  )
}
