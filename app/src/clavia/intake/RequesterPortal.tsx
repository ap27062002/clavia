// The requester's view of a request (the reference's intake-portal.js): what
// the person who asked sees when they follow the link in legal's
// acknowledgement — where it stands, who has it, what legal is waiting on them
// for, the documents shared with them, and the messages between them. No
// internal notes, no playbook. Address: /intake/<id>/requester
//
// What the requester may see is NOT decided here: every activity row carries `portal`,
// set by the automation that wrote it, and this screen shows the rows where it is true.
// A filter written in the browser ("hide notes") would be a guess about visibility that
// the next activity kind quietly breaks.
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ClaviaQuill } from '@/clavia/Quill'
import {
  ENTITY,
  REQUEST_STAGE_LABEL,
  SOURCE_LABEL,
  failureMessage,
  labelOf,
  memberName,
  usePostRequestActivity,
  useRefresh,
  useRequest,
  useRequestActivity,
  useRequestDocuments,
  useDocumentVersions,
  useMemberIndex,
} from '@/data'
import { Face } from '@/clavia/shared/Face'
import { Tile } from '@/clavia/shared/cells'

const day = (epoch?: number) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? new Date(epoch).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
    : '—'
const when = (epoch?: number) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? `${day(epoch)}, ${new Date(epoch).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`
    : '—'

export default function RequesterPortal() {
  const { requestId } = useParams()
  const navigate = useNavigate()
  const index = useMemberIndex()
  const refresh = useRefresh()
  const { data: found, loading, error } = useRequest(requestId)
  const r = found?.[0]
  const { data: activityRows } = useRequestActivity(r?.id)
  const { data: docRows } = useRequestDocuments(r?.id)
  const documentIds = useMemo(() => (docRows ?? []).map((d) => d.id), [docRows])
  const { data: versionRows } = useDocumentVersions(documentIds)
  const { postActivity, isPending } = usePostRequestActivity()
  const [answer, setAnswer] = useState('')

  if (loading) {
    return (
      <div className="cv-app rqo" style={{ minHeight: '100vh' }}>
        <main className="rqo-page">
          <p className="rqo-none">Loading your request…</p>
        </main>
      </div>
    )
  }
  if (error || !r) {
    return (
      <div className="cv-app rqo" style={{ minHeight: '100vh' }}>
        <main className="rqo-page">
          <p className="rqo-none">
            {error
              ? 'This request could not be loaded. Try the link again in a moment.'
              : `There is no request called “${requestId}”.`}
          </p>
        </main>
      </div>
    )
  }

  const submitter = memberName(index, r.submitter)
  const assignee = memberName(index, r.assignee)
  // what legal shared with them, as the automations marked it
  const said = (activityRows ?? []).filter((a) => a.portal === true)
  const lastFromLegal = [...said].reverse().find((a) => a.who !== r.submitter)
  const waiting = r.waiting_on === 'requester' && r.status !== 'done'
  const via = r.source ? `${labelOf(SOURCE_LABEL, r.source).toLowerCase()} it came in on` : 'email'

  const send = async () => {
    const body = answer.trim()
    if (!body || isPending) return
    try {
      const result = await postActivity({ requestKey: r.request_key, kind: 'reply', body })
      refresh(ENTITY.requestActivity, ENTITY.request)
      setAnswer('')
      toast.success(result.message || `Sent to ${assignee ? assignee.split(' ')[0] : 'legal'}`)
    } catch (failure) {
      toast.error(failureMessage(failure, 'Your answer could not be sent.'))
    }
  }

  return (
    <div className="cv-app rqo" style={{ minHeight: '100vh', overflow: 'auto' }}>
      <header className="rqo-bar">
        <span className="rqo-brand">
          <ClaviaQuill tone="paper" className="rqo-q" />
          <span>Lumen Legal</span>
        </span>
        <span className="rqo-as">Signed in as {submitter ?? 'the requester'}</span>
        <button className="rqo-exit" type="button" title="Back to the request in Clavia" onClick={() => navigate(`/intake/${r.request_key}`)}>
          Exit requester view
        </button>
      </header>
      <main className="rqo-page">
        <div className="rqo-head">
          <div className="rqo-meta">
            {r.request_key}
            <span className="mt-sep">·</span>Sent {day(r.created_at)}
            <span className="mt-sep">·</span>Due {day(r.due)}
          </div>
          <h1 className="rqo-title">{r.title ?? 'Your request'}</h1>
          <div className="rqo-who">
            {assignee ? (
              <>
                <Face name={assignee} className="pb-av" />
                <span>{assignee} has this</span>
              </>
            ) : (
              <span className="rqo-faint">Waiting to be picked up by legal</span>
            )}
            <span className="mt-sep">·</span>
            {waiting ? <b>Waiting on you</b> : <span>With legal</span>}
          </div>
          {r.stage && (
            <ol className="rqo-steps">
              <li className="rqo-step is-now">
                <span className="rqo-step-dot" />
                <span className="rqo-step-t">{labelOf(REQUEST_STAGE_LABEL, r.stage)}</span>
              </li>
            </ol>
          )}
        </div>
        {waiting && (
          <section className="rqo-ask">
            <h2 className="rqo-h">Legal needs something from you</h2>
            {lastFromLegal && (
              <div className="rqo-askq">
                <span className="rqo-askq-who">
                  {memberName(index, lastFromLegal.who) ?? lastFromLegal.who_label ?? 'Legal'} · {when(lastFromLegal.at)}
                </span>
                <p>{lastFromLegal.message_body || lastFromLegal.what}</p>
              </div>
            )}
            <textarea className="mx-rqf-in mx-rqf-ta rqo-box" rows={3} placeholder="Your answer" aria-label="Your answer" value={answer} onChange={(e) => setAnswer(e.target.value)} />
            <div className="rqo-ask-foot">
              <span className="rqo-or">Or reply to the {via}; it lands here too.</span>
              <button className="pb-btn pb-btn--primary" type="button" disabled={!answer.trim() || isPending} onClick={() => void send()}>
                {isPending ? 'Sending…' : 'Send Answer'}
              </button>
            </div>
          </section>
        )}
        <section>
          <h2 className="rqo-h">Documents</h2>
          <div className="rqo-docs">
            {(docRows ?? []).length ? (
              (docRows ?? []).map((d) => {
                const versions = (versionRows ?? []).filter((v) => v.document === d.id)
                const latest = versions[versions.length - 1]
                return (
                  <div key={d.id} className="rqo-doc">
                    <Tile kind="file" ext="doc" />
                    <span className="rqo-doc-n">{(d.title ?? d.document_key).replace(/\.docx?$/i, '')}</span>
                    <span className="rqo-doc-v">
                      v{latest?.number ?? versions.length}
                      {latest?.created_at ? ` · ${day(latest.created_at)}` : ''}
                    </span>
                  </div>
                )
              })
            ) : (
              <p className="rqo-none">Nothing shared yet. Legal will add documents here as they are ready.</p>
            )}
          </div>
        </section>
        <section>
          <h2 className="rqo-h">Messages</h2>
          <div className="rqo-talk">
            {said.length === 0 && <p className="rqo-none">No messages yet.</p>}
            {[...said].reverse().map((a) => {
              const mine = a.who === r.submitter
              return (
                <div key={a.id} className={`rqo-msg${mine ? ' is-you' : ' is-legal'}`}>
                  <div className="rqo-msg-h">
                    <span className="rqo-msg-who">
                      {mine ? 'You' : (memberName(index, a.who) ?? a.who_label ?? 'Legal')}
                    </span>
                    <span className="rqo-msg-at">{when(a.at)}</span>
                  </div>
                  <div className="rqo-msg-t">
                    {a.message_subject && <div className="rqo-msg-s">{a.message_subject}</div>}
                    {a.message_body || a.what}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
