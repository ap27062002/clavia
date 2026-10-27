// The page one thing sits on (the reference's mxDetailPage): the way back, its
// mark and name — typed straight onto the page, no box — what can be done with
// it, a line of facts about it, and its description.
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

const Chev = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

export function BackLink({ to, label }: { to: string; label: string }) {
  const navigate = useNavigate()
  return (
    <button className="mx-back" type="button" onClick={() => navigate(to)}>
      <span className="mx-back-ar">
        <Chev />
      </span>
      {label}
    </button>
  )
}

export default function DetailPage({
  back,
  backTo,
  tile,
  name,
  placeholder,
  onName,
  actions,
  sub,
  description,
  onDescription,
  children,
}: {
  back: string
  backTo: string
  tile: ReactNode
  name: string
  placeholder: string
  onName: (v: string) => void
  actions?: ReactNode
  sub?: ReactNode
  description?: string
  onDescription?: (v: string) => void
  children: ReactNode
}) {
  return (
    <div className="pb mx mx-page">
      <BackLink to={backTo} label={back} />
      <header className="mx-head">
        <div className="mx-head-main">
          {tile}
          <input className="mx-title" value={name} placeholder={placeholder} aria-label="Name" onChange={(e) => onName(e.target.value)} />
        </div>
        <div className="mx-head-acts">{actions}</div>
      </header>
      {sub && <div className="mx-sub">{sub}</div>}
      {onDescription && (
        <textarea
          className="mx-desc"
          rows={1}
          placeholder="Add a description"
          aria-label="Description"
          value={description ?? ''}
          onChange={(e) => onDescription(e.target.value)}
        />
      )}
      {children}
    </div>
  )
}
