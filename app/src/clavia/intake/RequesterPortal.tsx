// The requester's view of a request (the reference's intake-portal.js): what
// the person who asked sees when they follow the link in legal's
// acknowledgement — where it stands, who has it, what legal is waiting on them
// for, the documents shared with them, and the messages between them. No
// internal notes, no playbook. Address: /intake/<id>/requester
import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ClaviaQuill } from '@/clavia/Quill'
import { useIntakeStore } from '@/clavia/data/intakeStore'
import type { IntakeEvent } from '@/clavia/data/intake'
import { Face } from '@/clavia/shared/Face'
import { Tile } from '@/clavia/shared/cells'
import { LEGAL } from '@/clavia/intake/common'

const day = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
const when = (iso: string) => `${day(iso)}, ${new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`
const legalSide = (who: string) => who === 'Clavia' || LEGAL.some((p) => p.name === who)

export default function RequesterPortal() {
  const { requestId } = useParams()
  const r = useIntakeStore((s) => s.requests.find((x) => x.id === requestId))
  const update = useIntakeStore((s) => s.update)
  const log = useIntakeStore((s) => s.log)
  const navigate = useNavigate()
  const [answer, setAnswer] = useState('')
  if (!r) return <Navigate to="/intake" replace />

  /* only what was said to them or by them */
  const said = r.activity.filter((a) => a.ev === 'submit' || a.kind === 'reply').sort((a, b) => a.when.localeCompare(b.when))
  const last = said[said.length - 1]
  const waiting = r.waitingOn !== 'legal' && !!last && last.kind === 'reply' && legalSide(last.who) && r.status !== 'done'
  const lastAsk = [...said].reverse().find((a) => a.kind === 'reply' && legalSide(a.who))
  const via = r.source === 'teams' ? 'message in Teams' : r.source === 'slack' ? 'message in Slack' : 'email'

  const send = () => {
    const t = answer.trim()
    if (!t) return
    log(r.id, { who: r.submitter, kind: 'reply', what: t[0]!.toUpperCase() + t.slice(1) } as Omit<IntakeEvent, 'when'>)
    update(r.id, (x) => void (x.waitingOn = 'legal'))
    setAnswer('')
    toast(`Sent to ${r.attorney ? r.attorney.split(' ')[0] : 'legal'}`)
  }

  return (
    <div className="cv-app rqo" style={{ minHeight: '100vh', overflow: 'auto' }}>
      <header className="rqo-bar">
        <span className="rqo-brand">
          <ClaviaQuill tone="paper" className="rqo-q" />
          <span>Lumen Legal</span>
        </span>
        <span className="rqo-as">Signed in as {r.submitter}</span>
        <button className="rqo-exit" type="button" title="Back to the request in Clavia" onClick={() => navigate(`/intake/${r.id}`)}>
          Exit requester view
        </button>
      </header>
      <main className="rqo-page">
        <div className="rqo-head">
          <div className="rqo-meta">
            {r.id}
            <span className="mt-sep">·</span>Sent {day(r.created)}
            <span className="mt-sep">·</span>Due {day(r.due)}
          </div>
          <h1 className="rqo-title">{r.title}</h1>
          <div className="rqo-who">
            {r.attorney ? (
              <>
                <Face name={r.attorney} className="pb-av" />
                <span>{r.attorney} has this</span>
              </>
            ) : (
              <span className="rqo-faint">Waiting to be picked up by legal</span>
            )}
            <span className="mt-sep">·</span>
            {waiting ? <b>Waiting on you</b> : <span>With legal</span>}
          </div>
          <ol className="rqo-steps">
            {r.stages.map((name, i) => (
              <li key={name} className={`rqo-step${i < r.stage ? ' is-past' : i === r.stage ? ' is-now' : ''}`}>
                <span className="rqo-step-dot" />
                <span className="rqo-step-t">{name}</span>
              </li>
            ))}
          </ol>
        </div>
        {waiting && (
          <section className="rqo-ask">
            <h2 className="rqo-h">Legal needs something from you</h2>
            {lastAsk && (
              <div className="rqo-askq">
                <span className="rqo-askq-who">
                  {lastAsk.who === 'Clavia' ? 'Legal' : lastAsk.who} · {when(lastAsk.when)}
                </span>
                <p>{lastAsk.what}</p>
              </div>
            )}
            <textarea className="mx-rqf-in mx-rqf-ta rqo-box" rows={3} placeholder="Your answer" aria-label="Your answer" value={answer} onChange={(e) => setAnswer(e.target.value)} />
            <div className="rqo-ask-foot">
              <span className="rqo-or">Or reply to the {via}; it lands here too.</span>
              <button className="pb-btn pb-btn--primary" type="button" disabled={!answer.trim()} onClick={send}>
                Send Answer
              </button>
            </div>
          </section>
        )}
        <section>
          <h2 className="rqo-h">Documents</h2>
          <div className="rqo-docs">
            {r.documents.length ? (
              r.documents.map((d) => {
                const v = d.versions[d.versions.length - 1]
                return (
                  <div key={d.id} className="rqo-doc">
                    <Tile kind="file" ext="doc" />
                    <span className="rqo-doc-n">{d.title.replace(/\.docx?$/i, '')}</span>
                    <span className="rqo-doc-v">
                      v{d.versions.length}
                      {v?.when ? ` · ${day(v.when)}` : ''}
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
            {[...said].reverse().map((a, i) => (
              <div key={i} className={`rqo-msg${legalSide(a.who) ? ' is-legal' : ' is-you'}`}>
                <div className="rqo-msg-h">
                  <span className="rqo-msg-who">{a.who === r.submitter ? 'You' : a.who === 'Clavia' ? 'Legal' : a.who}</span>
                  <span className="rqo-msg-at">{when(a.when)}</span>
                </div>
                <div className="rqo-msg-t">
                  {a.msg?.subject && <div className="rqo-msg-s">{a.msg.subject}</div>}
                  {a.msg ? a.msg.body : a.ev === 'submit' ? r.detail || 'Submitted the request' : a.what}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
