import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useTemplateStore } from '@/clavia/data/templateStore'
import TemplateDocument from '@/clavia/templates/TemplateDocument'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Plus } from 'lucide-react'

export default function TemplateKeepPage() {
  const { templateId } = useParams()
  const navigate = useNavigate()
  const template = useTemplateStore((s) => s.templates.find((t) => t.id === templateId))
  const update = useTemplateStore((s) => s.update)
  const [newField, setNewField] = useState('')

  if (!template) return <Navigate to="/templates" replace />

  const addField = () => {
    const label = newField.trim()
    if (!label) return
    const key = label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
    update(template.id, { fields: [...template.fields, { key, label, hint: '' }] })
    setNewField('')
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--cv-line)] px-6 py-3">
        <div className="flex items-center gap-3">
          <Link to="/templates" className="text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]">
            <ArrowLeft size={16} />
          </Link>
          <Input
            value={template.name}
            onChange={(e) => update(template.id, { name: e.target.value })}
            className="h-8 w-64 border-none bg-transparent px-0 text-base font-medium shadow-none focus-visible:ring-0"
          />
          <span className="text-xs text-[var(--cv-text-soft)]">v{template.version} · Keep</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => update(template.id, { status: 'live' })}>
            Publish
          </Button>
          <Button variant="outline">Open in Word</Button>
          <Button onClick={() => navigate(`/templates/${template.id}/use`)}>Use Template</Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-y-auto bg-white">
          <TemplateDocument template={template} editableChips />
        </div>
        <aside className="w-72 flex-none overflow-y-auto border-l border-[var(--cv-line)] bg-[var(--cv-panel)] p-4">
          <h3 className="mb-3 text-xs font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">Fields</h3>
          <div className="flex flex-col gap-3">
            {template.fields.map((f) => (
              <div key={f.key} className="rounded-md border border-[var(--cv-line)] bg-white p-2.5">
                <div className="text-[13px] font-medium text-[var(--cv-text)]">{f.label}</div>
                <div className="text-xs text-[var(--cv-text-soft)]">{f.hint || 'No example yet'}</div>
              </div>
            ))}
            {template.fields.length === 0 && <p className="text-xs text-[var(--cv-text-soft)]">No fields yet.</p>}
          </div>
          <div className="mt-4 flex gap-2">
            <Input
              placeholder="Add field"
              value={newField}
              onChange={(e) => setNewField(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addField()}
              className="h-8"
            />
            <Button size="icon" className="h-8 w-8 flex-none" onClick={addField}>
              <Plus size={14} />
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}
