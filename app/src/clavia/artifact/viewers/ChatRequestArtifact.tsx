// The request beside a Submit with AI chat (the prototype's rqRender, proto:src/intake-ai.js),
// drawn from the draft the Clavia agent saves with update_draft rather than from a store in the
// page. It is open from the moment the chat opens: empty ("Your request takes shape here") until
// the agent's first update_draft makes the draft, then filled in as the agent learns more. Submit
// sends "Submit the request" into the chat, as the prototype's does, and the agent submits it.
import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, CONTRACT_D, EXPAND_D, Ic } from '@/clavia/artifact/components/icons'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { useChatDraft } from '@/clavia/assistant/useChatDraft'
import { WHAT } from '@/clavia/intake/requestDraft'
import { Face } from '@/clavia/shared/Face'
import { REQUEST_TYPE_LABEL, labelOf, type RequestRow } from '@/data'
import { SIGNED_IN_UNKNOWN, useSignedInName } from '@/data/signedInName'

/** a small icon at its own size; the canvas's Ic is fixed at the header's */
const Sm = ({ d, size }: { d: string; size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
const fmt = (ms: number) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const DONE_D = '<path d="m5.5 12.5 4 4 9-9.5"/>'
const CLIP_D = '<path d="M20.5 11.5 12.6 19.4a5 5 0 0 1-7.1-7.1l8-8a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>'
/** the missing items that hold a draft back, as `Legal Intake | Update Draft` names them */
const BLOCKING = ['Their document', 'The final document', 'Their DPA or questions']
/** the request's icon, for the chat header's way back to this panel */
export const CHAT_REQUEST_D = '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/><path d="M10 12h5M10 15.5h5"/>'
/** submitted means legal gave it a number; request_key falls back to the row id before that */
const numberOf = (r: RequestRow | undefined) => (r && r.legal_status !== 'draft' && r.request_key !== r.id ? r.request_key : undefined)

function SubmitButton({ r }: { r: RequestRow | undefined }) {
  const send = useAssistantBridge((s) => s.send)
  const busy = useAssistantBridge((s) => s.busy)
  const navigate = useNavigate()
  const done = numberOf(r)
  // set on click, so a second click before the reply starts sends nothing
  const [sent, setSent] = useState(false)
  useEffect(() => {
    if (!sent) return
    if (busy) return setSent(false)
    const t = setTimeout(() => setSent(false), 8000)
    return () => clearTimeout(t)
  }, [sent, busy])
  return (
    <button
      className={`xp-btn rqa-submit${done ? ' is-done' : ''}`}
      type="button"
      disabled={!done && (!r || r.ready !== true || busy || sent || !send)}
      onClick={() => {
        if (done) return navigate(`/intake/${done}`)
        setSent(true)
        send?.('Submit the request')
      }}
    >
      {done && (
        <span className="rqa-submit-ic">
          <Sm d={DONE_D} size={13} />
        </span>
      )}
      {done ? `Open ${done}` : 'Submit Request'}
    </button>
  )
}

function Card({ r }: { r: RequestRow | undefined }) {
  const me = useSignedInName()
  const type = labelOf(REQUEST_TYPE_LABEL, r?.type)
  if (!r || !type)
    return (
      <div className="rqart">
        <div className="rqb-empty">
          <div className="rqb-ghost">
            {['w60', 'w90', 'w75', 'w40', 'w85', 'w55'].map((w) => (
              <i key={w} className={w} />
            ))}
          </div>
          <b>Your request takes shape here</b>
          <p>As you talk, the details fill in: who it is with, the deal, the dates, and what legal still needs.</p>
        </div>
      </div>
    )

  const first = me === SIGNED_IN_UNKNOWN ? me : me.split(' ')[0]!
  const number = numberOf(r)
  const draft = !number
  const cp = r.counterparty_info
  const who = cp?.legal_name || cp?.name
  const deal = r.deal_info
  const due = r.due ? fmt(r.due) : null
  const purpose = r.purpose?.replace(/^\w/, (c) => c.toLowerCase())
  const summary = `${first} needs ${WHAT[type] ?? 'help'}${who ? ` with ${who}` : ''}${purpose ? `, for ${purpose}` : ''}${deal?.name ? `, as part of the ${deal.name} deal` : ''}${due ? `, by ${due}` : ''}.`
  const blocking = draft && r.ready === false ? (r.missing_details ?? []).filter((m) => BLOCKING.includes(m)) : []

  const row = (label: string, val: ReactNode | null | undefined) => (
    <div key={label} className={`rqd-c rqb-row${val == null || val === '' ? ' is-wait' : ''}`}>
      <span className="rqd-l">{label}</span>
      <span className="rqd-v">{val == null || val === '' ? 'Empty' : val}</span>
    </div>
  )
  const sec = (title: string, rows: ReactNode[]) => (
    <section className="rqv">
      <h3 className="rqv-h">{title}</h3>
      <div className="rqv-rows">{rows.filter(Boolean)}</div>
    </section>
  )

  return (
    <div className="rqart">
      <article className="rqb-page">
        {draft ? (
          <div className="rqa-status is-draft">
            <span className="rqa-status-dot" />
            Draft · not sent to legal yet
          </div>
        ) : (
          <div className="rqa-status">
            <span className="rqa-status-dot" />
            Submitted as {number} · with legal
          </div>
        )}
        <h2 className="rqb-title">{r.title ?? 'New request'}</h2>
        <p className="rqb-sum">{summary}</p>
        {sec('Request', [
          row('Type', type),
          row('Needed by', due),
          row('Priority', r.urgent ? 'Urgent' : 'Normal'),
          type === 'NDA' ? row('Purpose', r.purpose ?? null) : null,
          ['NDA', 'Drafting'].includes(type)
            ? row('Starts from', r.paper === 'theirs' ? `${who ?? 'Their'}’s paper` : r.paper === 'ours' ? 'Our template' : null)
            : null,
        ])}
        {type !== 'Advice' &&
          sec('Counterparty', [
            row('Name', who ?? null),
            cp?.company_type ? row('Company type', cp.company_type) : null,
            cp?.registration_no ? row('Company no.', cp.registration_no) : null,
            cp?.registered_office ? row('Registered office', cp.registered_office) : null,
            r.contact?.name
              ? row(
                  'Contact',
                  <span className="rqv-who">
                    <Face name={r.contact.name} className="mx-ini pb-av rqv-av" />
                    <span className="rqv-main">{r.contact.name}</span>
                  </span>,
                )
              : null,
          ])}
        {deal?.name &&
          sec('Deal', [
            row('Deal', deal.name),
            deal.value_text ? row('Value', deal.value_text) : null,
            deal.stage ? row('Stage', deal.stage) : null,
            deal.expected_close ? row('Expected close', fmt(deal.expected_close)) : null,
          ])}
        {blocking.length > 0 && (
          <section className="rqb-need">
            <span className="rqb-need-ic">
              <Sm d={CLIP_D} size={15} />
            </span>
            <span className="rqb-need-t">
              <b>{blocking.join(', ')}</b>
              <span>The one thing legal needs before you can submit. Everything else is optional.</span>
            </span>
          </section>
        )}
      </article>
    </div>
  )
}

/** The panel: the request's name, Submit, full screen and close, and the card. */
export default function ChatRequestArtifact() {
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded } = useArtifactStore.getState()
  const r = useChatDraft()
  return (
    <div className="deck-view" data-kind="request" data-banner="false">
      <header className="deck-top">
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">{r?.title ?? 'New request'}</span>
          </div>
        </div>
        <div className="deck-top-actions">
          <SubmitButton r={r} />
          <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={() => setExpanded(!expanded)}>
            <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
          </button>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={close}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="artifact-shell" data-readonly="false">
        <Card r={r} />
      </div>
    </div>
  )
}
