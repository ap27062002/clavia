import { useState } from 'react'
import { WORKSPACE_DEFAULT } from '@/clavia/data/settings'
import PageHeader from '@/clavia/settings/PageHeader'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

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
    <div>
      <PageHeader title="General" />
      <div className="max-w-md px-8 py-6">
        <div className="flex flex-col gap-4">
          {FIELDS.map(([key, label, hint]) => (
            <div key={key}>
              <Label className="mb-1.5 text-xs font-medium text-[var(--cv-text-soft)]">{label}</Label>
              <Input value={ws[key]} onChange={(e) => setWs((w) => ({ ...w, [key]: e.target.value }))} />
              <p className="mt-1 text-xs text-[var(--cv-text-soft)]">{hint}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
