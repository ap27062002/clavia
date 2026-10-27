import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePlaybookStore } from '@/clavia/data/playbookStore'
import type { Playbook } from '@/clavia/data/playbooks'
import SharedTable, { type TableColumn } from '@/clavia/shared/SharedTable'
import NewPlaybookDialog from '@/clavia/playbooks/NewPlaybookDialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

const STATUS_VARIANT: Record<Playbook['status'], 'success' | 'secondary' | 'default'> = {
  live: 'success',
  draft: 'secondary',
  archived: 'default',
}

const STATUS_LABEL: Record<Playbook['status'], string> = { live: 'Live', draft: 'Draft', archived: 'Archived' }

const columns: TableColumn<Playbook>[] = [
  { key: 'name', label: 'Name', render: (p) => <span className="font-medium">{p.name}</span>, sortValue: (p) => p.name.toLowerCase() },
  { key: 'status', label: 'Status', render: (p) => <Badge variant={STATUS_VARIANT[p.status]}>{STATUS_LABEL[p.status]}</Badge>, sortValue: (p) => p.status },
  { key: 'owner', label: 'Owner', render: (p) => p.owner, sortValue: (p) => p.owner },
  {
    key: 'updated',
    label: 'Last updated',
    render: (p) => new Date(p.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
    sortValue: (p) => p.updated,
  },
]

export default function PlaybooksListScreen() {
  const playbooks = usePlaybookStore((s) => s.playbooks)
  const duplicate = usePlaybookStore((s) => s.duplicate)
  const remove = usePlaybookStore((s) => s.remove)
  const navigate = useNavigate()
  const [newOpen, setNewOpen] = useState(false)

  const tabs = (['live', 'draft', 'archived'] as const).map((k) => ({ key: k, label: STATUS_LABEL[k] }))

  return (
    <div className="px-8 py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="cv-serif text-xl text-[var(--cv-text)]">Playbooks</h1>
        <Button onClick={() => setNewOpen(true)}>
          <Plus size={14} /> New Playbook
        </Button>
      </div>

      <SharedTable
        items={playbooks}
        columns={columns}
        tabs={tabs}
        tabOf={(p) => p.status}
        getId={(p) => p.id}
        rowHref={(p) => `/playbooks/${p.id}`}
        searchText={(p) => [p.name, p.owner, p.description].join(' ')}
        defaultSort="updated"
        emptyLabel="No playbooks yet."
        rowMenu={(p) => [
          { label: 'View', onSelect: (row) => navigate(`/playbooks/${row.id}`) },
          { label: 'Edit', onSelect: (row) => navigate(`/playbooks/${row.id}`) },
          { label: 'Share', onSelect: () => {} },
          { label: 'Duplicate', onSelect: (row) => duplicate(row.id) },
          { label: 'Delete', onSelect: (row) => remove(row.id), danger: true, separator: true },
        ]}
      />

      <NewPlaybookDialog open={newOpen} onOpenChange={setNewOpen} />
    </div>
  )
}
