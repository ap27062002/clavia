// Settings › Intake › Request details: what Clavia needs to know for each kind of
// request, read from the intake settings' `detailsByType` (legal_intake_settings, LB-72):
// `[{type: "<type label>", fields: ["<detail label>", …]}]`, keyed by the type's LABEL.
// These exact strings are what Create Request matches on and keeps in `missing`.
//
// READ-ONLY for now. Legal Intake | Settings saves into the row's `design.<part>`, while
// Create Request reads `detailsByType` from the row itself — a save through it would
// change nothing intake does. Until there is one that does, this page offers no Edit.
import { readRequestDetails, requestTypeLabel, useIntakeSettings } from '@/data'
import PageHeader from '@/clavia/settings/PageHeader'

export default function RequestDetailsPage() {
  const { data: settingsRows, loading, error } = useIntakeSettings()
  const settings = settingsRows?.[0]
  const stored = readRequestDetails(settings?.detailsByType ?? [])

  return (
    <div>
      <PageHeader
        title="Request details"
        line="What Clavia needs to know for each kind of request. If the ask doesn’t say, Clavia asks in the same thread before it’s routed."
      />
      <div className="px-8 py-6">
        {error ? (
          <p className="text-sm text-[var(--cv-text-soft)]">These settings could not be loaded. Try again in a moment.</p>
        ) : loading ? (
          <p className="text-sm text-[var(--cv-text-soft)]">Loading these settings…</p>
        ) : stored.length === 0 ? (
          <p className="text-sm text-[var(--cv-text-soft)]">
            Nothing is asked for yet. Until this is set, Clavia routes a request on what the ask itself says.
          </p>
        ) : (
          <>
            <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
              {stored.map((row) => (
                <div key={row.type} className="px-4 py-3">
                  {/* the settings key these by LABEL; a code would read as its label */}
                  <div className="text-[13.5px] font-medium text-[var(--cv-text)]">
                    {requestTypeLabel(row.type)}
                  </div>
                  <div className="text-xs text-[var(--cv-text-soft)]">
                    {/* the settings' own wording, verbatim: it is what intake reports back as missing */}
                    {row.fields.length ? row.fields.join(' · ') : 'Nothing asked for'}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 max-w-md text-xs text-[var(--cv-text-soft)]">
              These are the details intake asks for today. Changing them here is not available yet.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
