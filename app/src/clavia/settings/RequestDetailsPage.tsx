import { useState } from 'react'
import { ST_DETAILS_DEFAULT } from '@/clavia/data/settings'
import PageHeader from '@/clavia/settings/PageHeader'

export default function RequestDetailsPage() {
  const [details] = useState(ST_DETAILS_DEFAULT)

  return (
    <div>
      <PageHeader
        title="Request details"
        line="What Clavia needs to know for each kind of request. If the ask doesn’t say, Clavia asks in the same thread before it’s routed."
      />
      <div className="px-8 py-6">
        <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
          {Object.entries(details).map(([type, fields]) => (
            <div key={type} className="flex items-center justify-between px-4 py-3">
              <div>
                <div className="text-[13.5px] font-medium text-[var(--cv-text)]">{type}</div>
                <div className="text-xs text-[var(--cv-text-soft)]">{fields.join(' · ')}</div>
              </div>
              <button type="button" className="text-xs text-[var(--cv-gold)] underline">
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
