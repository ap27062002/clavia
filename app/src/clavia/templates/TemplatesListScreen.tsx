import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template } from '@/clavia/data/templates'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { DocStatus, NameCell, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import NewTemplateDialog from '@/clavia/templates/NewTemplateDialog'

const columns: ListColumn<Template>[] = [
  { key: 'name', label: 'Name', cellClass: 'pb-td-name', render: (t) => <NameCell name={t.name || 'Untitled template'} tile="tpl" />, sortValue: (t) => t.name.toLowerCase() },
  { key: 'kind', label: 'Type', render: (t) => t.kind, sortValue: (t) => t.kind },
  { key: 'status', label: 'Status', render: (t) => <DocStatus st={t.status} />, sortValue: (t) => t.status },
  { key: 'version', label: 'Version', num: true, render: (t) => `v${t.version}`, sortValue: (t) => t.version },
  { key: 'used', label: 'Used', num: true, render: (t) => t.used, sortValue: (t) => t.used },
  { key: 'owner', label: 'Owner', cellClass: 'pb-td-owner', render: (t) => <OwnerCell name={t.owner} />, sortValue: (t) => t.owner },
  { key: 'updated', label: 'Last updated', cellClass: 'pb-td-when', render: (t) => fmtDay(t.updated), sortValue: (t) => t.updated },
]

const kindTab = (kind: Template['kind'], label: string): ListTab<Template> => ({ key: kind, label, match: (t) => t.kind === kind })
const tabs = [kindTab('Agreement', 'Agreements'), kindTab('Addendum', 'Addenda'), kindTab('Order form', 'Order Forms'), kindTab('Letter', 'Letters')]

export default function TemplatesListScreen() {
  const templates = useTemplateStore((s) => s.templates)
  const duplicate = useTemplateStore((s) => s.duplicate)
  const remove = useTemplateStore((s) => s.remove)
  const navigate = useNavigate()
  const [newOpen, setNewOpen] = useState(false)

  return (
    <ListPage
      module
      title="Templates"
      newLabel="New Template"
      onNew={() => setNewOpen(true)}
      items={templates}
      getId={(t) => t.id}
      columns={columns}
      tabs={tabs}
      cols="minmax(190px, 2.2fr) minmax(84px, 1fr) minmax(96px, 1fr) minmax(60px, 1fr) minmax(48px, 1fr) minmax(132px, 1fr) minmax(112px, 1fr) 32px"
      searchPlaceholder="Search templates"
      searchText={(t) => [t.name, t.kind, t.owner, t.description].join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      rowHref={(t) => `/templates/${t.id}`}
      emptyLabel="No templates yet."
      rowMenu={() => [
        { label: 'Use Template', onSelect: (row) => navigate(`/templates/${row.id}/use`) },
        { label: 'Edit', onSelect: (row) => navigate(`/templates/${row.id}`) },
        { label: 'Duplicate', onSelect: (row) => duplicate(row.id) },
        { label: 'Delete', onSelect: (row) => remove(row.id), danger: true, separator: true },
      ]}
    >
      <NewTemplateDialog open={newOpen} onOpenChange={setNewOpen} />
    </ListPage>
  )
}
