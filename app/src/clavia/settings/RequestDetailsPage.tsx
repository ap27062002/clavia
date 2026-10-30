// Settings › Intake › Request details: what Clavia needs to know for each kind of
// request, read from the intake settings' `detailsByType` (legal_intake_settings, LB-72):
// `[{type: "<type label>", fields: ["<detail label>", …]}]`, keyed by the type's LABEL.
// These exact strings are what Create Request matches on and keeps in `missing`.
//
// READ-ONLY for now. Legal Intake | Settings saves into the row's `design.<part>`, while
// Create Request reads `detailsByType` from the row itself — a save through it would
// change nothing intake does. Until there is one that does, this page offers no Edit.
//
// The markup is the reference's stDetailsPage (settings-intake.js), LB-161: one plain
// row per type. Its Edit and the dialog behind it are left out, for the reason above.
import { readRequestDetails, requestTypeLabel, useIntakeSettings } from '@/data'
import PageHeader from '@/clavia/settings/PageHeader'
import EmptyState from '@/clavia/shared/EmptyState'

export default function RequestDetailsPage() {
  const { data: settingsRows, loading, error } = useIntakeSettings()
  const settings = settingsRows?.[0]
  const stored = readRequestDetails(settings?.detailsByType ?? [])

  return (
    <div className="sx-page">
      <PageHeader
        title="Request details"
        line="What Clavia needs to know for each kind of request. If the ask doesn’t say, Clavia asks in the same thread before it’s routed."
      />
      <section className="sx-sec is-first">
        {error ? (
          <EmptyState tone="error" title="These settings could not be loaded" line="Try again in a moment." />
        ) : loading ? (
          <p className="sx-flow-s">Loading these settings…</p>
        ) : stored.length === 0 ? (
          <EmptyState
            icon="doc"
            title="Nothing is asked for yet"
            line="Until this is set, Clavia routes a request on what the ask itself says."
          />
        ) : (
          <>
            <div className="sx-list">
              {stored.map((row) => (
                <div key={row.type} className="sx-row is-plain is-static">
                  <span className="sx-row-m">
                    {/* the settings key these by LABEL; a code would read as its label */}
                    <span className="sx-row-n">{requestTypeLabel(row.type)}</span>
                    {/* the settings' own wording, verbatim: it is what intake reports back as missing */}
                    <span className="sx-row-s">{row.fields.length ? row.fields.join(' · ') : 'Nothing asked for'}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="sx-flow-s">These are the details intake asks for today. Changing them here is not available yet.</p>
          </>
        )}
      </section>
    </div>
  )
}
