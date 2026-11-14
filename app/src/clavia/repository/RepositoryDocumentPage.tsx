// One Repository document's page, at /repository/:id (screen.repository-details). A placeholder
// in this slice: the details page (feat.repository-details: the Document Fields, the custom
// fields, the viewer and the switcher) comes next. It keeps the way back, and Escape, which
// bring the list back with its filters, search, grouping and sort as they were
// (legal-repository-document.r.the-details-page-opens-in-place): the list's address rides in the
// navigation state.
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { BackLink } from '@/clavia/shared/DetailPage'
import { todayIso, useRepositoryDocument } from '@/data/repository'

export default function RepositoryDocumentPage() {
  const { documentId } = useParams()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? ''
  const back = `/repository${from}`
  const [today] = useState(todayIso)
  const doc = useRepositoryDocument(documentId, today)
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) navigate(back)
    }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [navigate, back])
  const name = doc.data?.document?.name
  return (
    <div className="pb mx mx-page">
      <BackLink to={back} label="Repository" />
      <header className="mx-head">
        <div className="mx-head-main">
          <h1 className="view-title">{name || 'Document'}</h1>
        </div>
      </header>
      <p className="mx-proj-none">
        {doc.data?.deleted ? doc.data.message || 'This document was deleted.' : 'The details of this document come next.'}
      </p>
    </div>
  )
}
