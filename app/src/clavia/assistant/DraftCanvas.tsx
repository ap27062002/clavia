// The draft beside the chat — what the Clavia Intake agent pushes to its canvas while
// someone builds a request through "Submit with AI". Address: /assistant/draft/<row id>
//
// It renders in an IFRAME the agent's canvas sizes, roughly 400–600px wide, inside the
// platform's own copilot surface. Three things follow from that:
//
//   * NO CHROME AND NO WAY OUT. No rail, no links, no navigation: a click that left this
//     document would strand the person inside a panel with no back button. The route sits
//     outside <Shell> for the same reason (see src/App.tsx).
//   * THE HANDLE IS THE ROW ID, not `RQ-…`. A draft has no number until `Legal Intake |
//     Create Request` allocates one, so `useRequest` — which filters on
//     `properties.number` — cannot find one. `useLegalRequestById` is the read for it.
//   * WHAT IS STILL MISSING IS THE POINT. The agent writes `missing` as it learns what it
//     does not know, and that list is what tells the person why the draft is not a request
//     yet. It leads the screen; the field values are there to be checked against it.
//
// Nothing here says the request was submitted, because a draft was not: the badge says
// Draft, and a row whose stored status is something else says that status instead rather
// than either claiming or denying a submit. `missing_details` holds the settings' own
// labels and is rendered verbatim, as it is on the request page.
import type { ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import {
  PAPER_LABEL,
  REQUEST_STATUS_LABEL,
  REQUEST_TYPE_LABEL,
  labelOf,
  useLegalRequestById,
} from '@/data'

/** The request page's details cell, at canvas width. An empty value reads as a dash. */
const cell = (label: string, value: ReactNode | null) => (
  <div className="rqd-c" key={label}>
    <span className="rqd-l">{label}</span>
    <span className="rqd-v">{value ?? <span className="rqv-none">—</span>}</span>
  </div>
)

/** The whole screen is one panel, so every state is drawn in the same frame. */
const Panel = ({ children }: { children: ReactNode }) => (
  <div className="cv-app rqart rqcv" style={{ minHeight: '100vh' }}>
    <article className="rqb-page">{children}</article>
  </div>
)

export default function DraftCanvas() {
  const { requestId } = useParams()
  const { data: found, loading, error } = useLegalRequestById(requestId)
  const r = found?.[0]

  if (loading) {
    return (
      <Panel>
        <p className="pb-empty mx-alt">Loading the draft…</p>
      </Panel>
    )
  }
  if (error) {
    return (
      <Panel>
        <p className="pb-empty mx-alt">
          This draft could not be loaded. It will appear here once the read succeeds.
        </p>
      </Panel>
    )
  }
  // An id that resolves to no row: say which id, so the person can tell the agent.
  if (!r) {
    return (
      <Panel>
        <p className="pb-empty mx-alt">
          There is no request stored under “{requestId ?? 'no id'}”.
        </p>
      </Panel>
    )
  }

  const draft = r.legal_status === 'draft'
  const cp = r.counterparty_info
  const missing = r.missing_details ?? []

  return (
    <Panel>
      <div className={`rqa-status${draft ? ' is-draft' : ''}`}>
        <span className="rqa-status-dot" />
        {draft
          ? 'Draft · not sent to legal yet'
          : `${labelOf(REQUEST_STATUS_LABEL, r.status) || 'Stored'}${r.request_key === r.id ? '' : ` · ${r.request_key}`}`}
      </div>
      {/* the agent names a draft as soon as it knows the type; until then it has none */}
      <h2 className="rqb-title">{r.title ?? 'Untitled request'}</h2>
      <section className="rqv">
        <div className="rqv-hrow">
          <h3 className="rqv-h">What is still missing</h3>
        </div>
        {missing.length > 0 ? (
          <ul className="rqp-ai-pts">
            {/* the settings' own labels, verbatim */}
            {missing.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        ) : (
          <p className="pb-empty mx-alt">Nothing recorded as missing.</p>
        )}
        {/* the agent's own flag, as stored — it can disagree with the list above, and
            reconciling the two here would hide one of the two facts */}
        <p className="rqcv-note">
          {r.ready === true
            ? 'The agent has marked this draft ready to submit.'
            : r.ready === false
              ? 'The agent has not marked this draft ready to submit.'
              : 'Whether this draft is ready to submit is not recorded.'}
        </p>
      </section>
      <section className="rqv">
        <h3 className="rqv-h">The request</h3>
        <div className="rqv-rows">
          {cell('Type', labelOf(REQUEST_TYPE_LABEL, r.type) || null)}
          {cell('Counterparty', cp?.legal_name || cp?.name || null)}
          {cell('Deal', r.deal_info?.name ?? null)}
          {cell('Whose paper', labelOf(PAPER_LABEL, r.paper) || null)}
          {cell('Governing law', r.governing_law ?? null)}
        </div>
      </section>
      <section className="rqv">
        <h3 className="rqv-h">What was asked for</h3>
        {r.detail ? (
          <p className="rqb-sum" style={{ marginTop: 0 }}>
            {r.detail}
          </p>
        ) : (
          <p className="pb-empty mx-alt">Nothing written down yet.</p>
        )}
      </section>
    </Panel>
  )
}
