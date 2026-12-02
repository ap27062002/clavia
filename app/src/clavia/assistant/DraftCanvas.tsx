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
//   * WHAT IS STILL OUTSTANDING IS THE POINT. The agent writes `missing` as it learns what
//     it does not know, and that list is what tells the person what the agent still needs.
//     It leads the screen; the field values are there to be checked against it. Its heading
//     is driven by `ready`, because `missing` alone does not say whether the draft can be
//     submitted — see the note on that section.
//
// Nothing here says the request was submitted, because a draft was not: the badge says
// Draft, and a row whose stored status is something else says that status instead rather
// than either claiming or denying a submit. `missing_details` holds the settings' own
// labels and is rendered verbatim, as it is on the request page.
import type { ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import EmptyState from '@/clavia/shared/EmptyState'
import {
  PAPER_LABEL,
  REQUEST_TYPE_LABEL,
  labelOf,
  statusLabel,
  useLegalRequestById,
} from '@/data'
import { RingNote } from '@/clavia/shared/Ring'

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
        <RingNote label="Loading the draft…" />
      </Panel>
    )
  }
  if (error) {
    return (
      <Panel>
        <EmptyState size="page" tone="error" title="This draft could not be loaded" line="It will appear here once the read succeeds." />
      </Panel>
    )
  }
  // An id that resolves to no row: say which id, so the person can tell the agent.
  if (!r) {
    return (
      <Panel>
        <EmptyState size="page" icon="search" title="Draft not found" line={<>There is no request stored under “{requestId ?? 'no id'}”.</>} />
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
          : `${statusLabel(r.status, r.pipeline) || 'Stored'}${r.request_key === r.id ? '' : ` · ${r.request_key}`}`}
      </div>
      {/* the agent names a draft as soon as it knows the type; until then it has none */}
      <h2 className="rqb-title">{r.title ?? 'Untitled request'}</h2>
      <section className="rqv">
        {/* `missing` and `ready` LOOK as though they contradict each other, and do not.
            `Legal Intake | Update Draft` computes:

              List blocking = missing.findAll { BLOCKING_LABELS.contains(it) }
              set.ready     = n.blocking.isEmpty()

            with BLOCKING_LABELS = ['Their document', 'The final document',
            'Their DPA or questions']. So `missing` is every required detail not yet
            supplied, and only document uploads actually hold a draft back — an NDA, whose
            required details are Counterparty / Mutual or one-way / Who signs for them /
            What it's for, is `ready` as soon as it has a type, however much is missing.

            An earlier version of this screen printed "ready to submit" under a heading
            reading "What is still missing", which is a flat contradiction to anyone
            reading it, and "ready to submit" is a thing a person acts on. The two facts
            are reconciled here instead, because together they say something true and
            separately they say something misleading.

            `blocking` is NOT stored on the row — Update Draft writes only `missing` and
            `ready` — so this cannot name WHICH items hold the draft back, and must phrase
            from `ready` alone.

            LB-114 gave `Legal Intake | Check Details` — the request page's Check again —
            the same blocking test, so every automation that writes the column now means
            this one thing by it and these states hold whichever of them wrote the row
            last. The `undefined` branches stay: a request that arrived from the form or a
            channel is never measured, so the column is absent rather than false on it. */}
        <div className="rqv-hrow">
          <h3 className="rqv-h">
            {missing.length === 0
              ? 'Nothing outstanding'
              : r.ready === true
                ? 'Still to add'
                : r.ready === false
                  ? 'Needed before this can go to legal'
                  : 'What is still missing'}
          </h3>
        </div>
        {missing.length > 0 && (
          <ul className="rqp-ai-pts">
            {/* the settings' own labels, verbatim */}
            {missing.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        )}
        <p className="rqcv-note">
          {missing.length === 0
            ? r.ready === true
              ? 'This draft can be submitted.'
              : 'Nothing is recorded as missing.'
            : r.ready === true
              ? 'None of these hold the draft back — it can be submitted now. Filling them in lets legal start faster.'
              : r.ready === false
                ? 'The draft cannot go to legal until these are filled in.'
                : 'Whether this draft can be submitted is not recorded.'}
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
          <EmptyState size="inline" line="Nothing written down yet." />
        )}
      </section>
    </Panel>
  )
}
