// Settings › Workspace › General, in the reference's markup (settings-intake.js
// stGeneralPage), LB-161. The fields still edit a local copy of the seed, as before.
import { useState } from 'react'
import { WORKSPACE_DEFAULT } from '@/clavia/data/settings'
import PageHeader from '@/clavia/settings/PageHeader'

const FIELDS: [keyof typeof WORKSPACE_DEFAULT, string, string][] = [
  ['name', 'Workspace name', 'Shown to requesters on their view of a request.'],
  ['company', 'Company', 'The legal entity on our paper.'],
  ['domain', 'Email domain', 'People with this domain can ask legal.'],
  ['mailbox', 'Legal mailbox', 'Where Clavia sends from when it replies by email.'],
  ['tz', 'Time zone', 'For due dates and reminders.'],
  ['days', 'Working days', 'Routing rules count due dates in working days.'],
]

export default function GeneralPage() {
  const [ws, setWs] = useState(WORKSPACE_DEFAULT)

  return (
    <div className="sx-page">
      <PageHeader title="General" />
      <section className="sx-sec is-first sx-fields">
        {FIELDS.map(([key, label, hint]) => (
          <label key={key} className="sx-field">
            <span className="sx-field-l">{label}</span>
            <input
              className="mx-rqf-in sx-in"
              type="text"
              value={ws[key]}
              onChange={(e) => setWs((w) => ({ ...w, [key]: e.target.value }))}
            />
            <span className="sx-field-s">{hint}</span>
          </label>
        ))}
      </section>
    </div>
  )
}
