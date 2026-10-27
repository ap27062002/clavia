import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template } from '@/clavia/data/templates'
import SharedTable, { type TableColumn } from '@/clavia/shared/SharedTable'
import NewTemplateDialog from '@/clavia/templates/NewTemplateDialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

const columns: TableColumn<Template>[] = [
  { key: 'name', label: 'Name', render: (t) => <span className="font-medium">{t.name || 'Untitled template'}</span>, sortValue: (t) => t.name.toLowerCase() },
  { key: 'kind', label: 'Type', render: (t) => t.kind, sortValue: (t) => t.kind },
  {
    key: 'status',
    label: 'Status',
    render: (t) => (
      <Badge variant={t.status === 'live' ? 'default' : 'secondary'}>{t.status === 'live' ? 'Live' : 'Draft'}</Badge>
    ),
    sortValue: (t) => t.status,
  },
  { key: 'used', label: 'Used', render: (t) => String(t.used), sortValue: (t) => t.used },
  { key: 'owner', label: 'Owner', render: (t) => t.owner, sortValue: (t) => t.owner },
  {
    key: 'updated',
    label: 'Last updated',
    render: (t) => new Date(t.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
    sortValue: (t) => t.updated,
  },
]

export default function TemplatesListScreen() {
  const templates = useTemplateStore((s) => s.templates)
  const duplicate = useTemplateStore((s) => s.duplicate)
  const remove = useTemplateStore((s) => s.remove)
  const navigate = useNavigate()
  const [newOpen, setNewOpen] = useState(false)

  const tabs = [...new Set(templates.map((t) => t.kind))].map((k) => ({ key: k, label: k === 'Order form' ? 'Order Forms' : `${k}s` }))

  return (
    <div className="px-8 py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="cv-serif text-xl text-[var(--cv-text)]">Templates</h1>
        <Button onClick={() => setNewOpen(true)}>
          <Plus size={14} /> New Template
        </Button>
      </div>

      <SharedTable
        items={templates}
        columns={columns}
        tabs={tabs}
        tabOf={(t) => t.kind}
        getId={(t) => t.id}
        rowHref={(t) => `/templates/${t.id}`}
        searchText={(t) => [t.name, t.kind, t.owner, t.description].join(' ')}
        defaultSort="updated"
        emptyLabel="No templates yet."
        rowMenu={(t) => [
          { label: 'Use Template', onSelect: (row) => navigate(`/templates/${row.id}/use`) },
          { label: 'Edit', onSelect: (row) => navigate(`/templates/${row.id}`) },
          { label: 'Duplicate', onSelect: (row) => duplicate(row.id) },
          { label: 'Delete', onSelect: (row) => remove(row.id), danger: true, separator: true },
        ]}
      />

      <NewTemplateDialog open={newOpen} onOpenChange={setNewOpen} />
    </div>
  )
}
