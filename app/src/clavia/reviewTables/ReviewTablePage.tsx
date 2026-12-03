// The review table's own screen, at /review-tables/:tableId. LB-1987 makes a table and opens it, but
// the table itself — its cells, columns and toolbar — is LB-1988, so this is a plain placeholder that
// names the table it opened. It reads the table from app/src/data/reviewTables.ts, the sample store
// (no backend: decided by Harshal Kotti, 2 Dec 2026).
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getReviewTable, maySeeTable, sampleCurrentUser, type ReviewTableRecord } from '@/data/reviewTables'
import './reviewTables.css'

/** The book's words for a person who is not on the table (legal-review-chat.open-a-table.t.no-access). */
const NO_ACCESS_WORDS = "You don't have access to this review table. Ask its owner to share it."

export default function ReviewTablePage() {
  const { tableId = '' } = useParams()
  const navigate = useNavigate()
  const me = sampleCurrentUser()
  const [table, setTable] = useState<ReviewTableRecord | null | undefined>(undefined)
  const [denied, setDenied] = useState(false)

  useEffect(() => {
    let live = true
    setTable(undefined)
    setDenied(false)
    getReviewTable(tableId).then((t) => {
      if (!live) return
      // a person not on the table sees none of it, not even its name
      // (legal-review-chat.open-a-table.r.no-access-says-ask-the-owner)
      if (t && !maySeeTable(tableId, me.id)) {
        setDenied(true)
        setTable(null)
        return
      }
      setTable(t)
    })
    return () => {
      live = false
    }
  }, [tableId, me.id])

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

  return (
    <div className="rt-create">
      <button className="rt-cr-back" type="button" onClick={() => navigate('/review-tables')}>
        Review tables
      </button>
      <h2 className="rt-cr-head">{table.name}</h2>
      <p className="rt-cr-sub">
        {table.documents} {table.documents === 1 ? 'document' : 'documents'}
      </p>
    </div>
  )
}
