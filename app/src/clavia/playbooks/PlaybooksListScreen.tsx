import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePlaybookStore } from '@/clavia/data/playbookStore'
import type { Playbook } from '@/clavia/data/playbooks'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { DocStatus, NameCell, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import NewPlaybookDialog from '@/clavia/playbooks/NewPlaybookDialog'

const columns: ListColumn<Playbook>[] = [
  { key: 'name', label: 'Name', cellClass: 'pb-td-name', render: (p) => <NameCell name={p.name} />, sortValue: (p) => p.name.toLowerCase() },
  { key: 'status', label: 'Status', render: (p) => <DocStatus st={p.status} />, sortValue: (p) => p.status },
  { key: 'clauses', label: 'Clauses', num: true, render: (p) => p.clauses.length, sortValue: (p) => p.clauses.length },
  { key: 'version', label: 'Version', num: true, render: (p) => `v${p.version}`, sortValue: (p) => p.version },
  { key: 'owner', label: 'Owner', cellClass: 'pb-td-owner', render: (p) => <OwnerCell name={p.owner} />, sortValue: (p) => p.owner },
  { key: 'updated', label: 'Last updated', cellClass: 'pb-td-when', render: (p) => fmtDay(p.updated), sortValue: (p) => p.updated },
]

const tabs: ListTab<Playbook>[] = [
  { key: 'live', label: 'Published', match: (p) => p.status === 'live' },
  { key: 'draft', label: 'Draft', match: (p) => p.status === 'draft' },
  { key: 'archived', label: 'Archived', match: (p) => p.status === 'archived' },
]

export default function PlaybooksListScreen() {
  const playbooks = usePlaybookStore((s) => s.playbooks)
  const duplicate = usePlaybookStore((s) => s.duplicate)
  const remove = usePlaybookStore((s) => s.remove)
  const navigate = useNavigate()
  const [newOpen, setNewOpen] = useState(false)

  return (
    <ListPage
      title="Playbooks"
      newLabel="New Playbook"
      onNew={() => setNewOpen(true)}
      items={playbooks}
      getId={(p) => p.id}
      columns={columns}
      tabs={tabs}
      searchPlaceholder="Search playbooks"
      searchText={(p) => [p.name, p.owner, p.description].join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      rowHref={(p) => `/playbooks/${p.id}`}
      emptyLabel="No playbooks yet."
      rowMenu={() => [
        { label: 'View', onSelect: (row) => navigate(`/playbooks/${row.id}`) },
        { label: 'Edit', onSelect: (row) => navigate(`/playbooks/${row.id}`) },
        { label: 'Duplicate', onSelect: (row) => duplicate(row.id) },
        { label: 'Delete', onSelect: (row) => remove(row.id), danger: true, separator: true },
      ]}
    >
      <NewPlaybookDialog open={newOpen} onOpenChange={setNewOpen} />
    </ListPage>
  )
}
