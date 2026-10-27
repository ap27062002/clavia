import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useRequestStore } from '@/clavia/data/requestStore'
import { STATUS_LABEL } from '@/clavia/data/requests'
import { ClaviaQuill } from '@/clavia/Quill'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, FileText } from 'lucide-react'

const FLAG_STYLE: Record<string, string> = {
  walkaway: 'border-[var(--destructive-border)] bg-[var(--destructive-subtle)] text-[var(--destructive-subtle-foreground)]',
  fallback: 'border-[var(--warning-border)] bg-[var(--warning-subtle)] text-[var(--warning-subtle-foreground)]',
  preferred: 'border-[var(--success-border)] bg-[var(--success-subtle)] text-[var(--success-subtle-foreground)]',
}

export default function RequestDetailPage() {
  const { requestId } = useParams()
  const navigate = useNavigate()
  const request = useRequestStore((s) => s.requests.find((r) => r.id === requestId))
  const addActivity = useRequestStore((s) => s.addActivity)
  const [reply, setReply] = useState('')
  const [internal, setInternal] = useState(false)

  if (!request) return <Navigate to="/requests" replace />

  const sendReply = () => {
    if (!reply.trim()) return
    addActivity(request.id, { who: 'You', what: reply.trim(), when: new Date().toISOString(), internal })
    setReply('')
  }

  return (
    <div className="flex h-full">
      <div className="min-w-0 flex-1 overflow-y-auto px-8 py-6">
        <Link to="/requests" className="mb-4 inline-flex items-center gap-1 text-sm text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]">
          <ArrowLeft size={14} /> Requests
        </Link>

        <header className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs text-[var(--cv-text-soft)]">
              <span className="font-mono">{request.id}</span>
              <Badge variant="secondary">{STATUS_LABEL[request.status]}</Badge>
            </div>
            <h1 className="cv-serif text-xl text-[var(--cv-text)]">{request.title}</h1>
            <p className="mt-1 text-sm text-[var(--cv-text-soft)]">
              {request.requester} · {request.team} · due {new Date(request.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
            </p>
          </div>
          {request.reviewContract && (
            <Button onClick={() => navigate(`/review?request=${request.id}`)}>Review with Clavia</Button>
          )}
        </header>

        <section className="mb-6">
          <h3 className="mb-2 text-sm font-semibold text-[var(--cv-text)]">The ask</h3>
          <p className="rounded-lg bg-[var(--cv-panel)] p-3 text-sm text-[var(--cv-text)]">{request.detail}</p>
        </section>

        {request.files.length > 0 && (
          <section className="mb-6">
            <h3 className="mb-2 text-sm font-semibold text-[var(--cv-text)]">Files</h3>
            <div className="flex flex-col gap-1.5">
              {request.files.map((f) => (
                <div key={f.name} className="flex items-center gap-2 rounded-md border border-[var(--cv-line)] px-3 py-2 text-sm">
                  <FileText size={14} className="text-[var(--cv-text-soft)]" />
                  {f.name}
                </div>
              ))}
            </div>
          </section>
        )}

        {request.firstPass && (
          <section className="mb-6">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--cv-text)]">
              <ClaviaQuill tone="paper" size={14} /> First pass
            </h3>
            <p className="mb-2 text-sm text-[var(--cv-text)]">{request.firstPass.summary}</p>
            <div className="flex flex-col gap-2">
              {request.firstPass.flags.map((f) => (
                <div key={f.topic} className={`rounded-md border px-3 py-2 text-sm ${FLAG_STYLE[f.k]}`}>
                  <b>{f.topic}</b> — {f.text}
                </div>
              ))}
            </div>
            {request.reviewContract && (
              <p className="mt-2 text-xs text-[var(--cv-text-soft)]">
                Suggested next step:{' '}
                <button type="button" className="text-[var(--cv-gold)] underline" onClick={() => navigate(`/review?request=${request.id}`)}>
                  Open the Contracts review
                </button>
              </p>
            )}
          </section>
        )}

        <section>
          <h3 className="mb-2 text-sm font-semibold text-[var(--cv-text)]">Activity</h3>
          <div className="flex flex-col gap-3">
            {request.activity.map((a, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="w-32 flex-none text-xs text-[var(--cv-text-soft)]">
                  {new Date(a.when).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                </span>
                <span>
                  <b>{a.who}</b> {a.what}
                  {a.internal && <span className="ml-1.5 text-xs text-[var(--cv-text-soft)]">(internal note)</span>}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Textarea rows={2} placeholder="Reply or add an internal note" value={reply} onChange={(e) => setReply(e.target.value)} />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-[var(--cv-text-soft)]">
                <input type="checkbox" checked={internal} onChange={(e) => setInternal(e.target.checked)} />
                Internal note
              </label>
              <Button size="sm" onClick={sendReply}>
                Send
              </Button>
            </div>
          </div>
        </section>
      </div>

      <aside className="w-72 flex-none overflow-y-auto border-l border-[var(--cv-line)] bg-[var(--cv-panel)] p-4">
        <h3 className="mb-3 text-xs font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">Facts</h3>
        <dl className="flex flex-col gap-3 text-sm">
          <Fact label="Type" value={request.type} />
          <Fact label="Counterparty" value={request.counterparty ?? '—'} />
          <Fact label="Requester" value={request.requester} />
          <Fact label="Attorney" value={request.attorney ?? 'Unassigned'} />
          <Fact label="Created" value={new Date(request.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} />
        </dl>
      </aside>
    </div>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-[var(--cv-text-soft)]">{label}</dt>
      <dd className="font-medium text-[var(--cv-text)]">{value}</dd>
    </div>
  )
}
