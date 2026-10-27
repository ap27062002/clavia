// Projects: a project gathers what already lives elsewhere in the app — vaults,
// playbooks, contracts — and the chats held about them. The list page; a
// project's own page comes in a later phase.
import { toast } from 'sonner'
import { SEED_PROJECTS, type Project, type ProjectStatus } from '@/clavia/data/projects'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { ModuleStatus, NameCell, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import type { StatusMark } from '@/clavia/icons'

const STATUS: Record<ProjectStatus, { label: string; color: string; mark: StatusMark }> = {
  active: { label: 'Active', color: '#3A8457', mark: 'half' },
  hold: { label: 'On Hold', color: '#7C8AA0', mark: 'paused' },
  closed: { label: 'Closed', color: '#B5B0A7', mark: 'done' },
}

const items = (p: Project) => p.vaults.length + p.playbooks.length + p.requests.length + p.chats.length

const columns: ListColumn<Project>[] = [
  { key: 'name', label: 'Name', cellClass: 'pb-td-name', render: (p) => <NameCell name={p.name} tile="proj" />, sortValue: (p) => p.name.toLowerCase() },
  { key: 'kind', label: 'Type', render: (p) => p.kind, sortValue: (p) => p.kind },
  { key: 'status', label: 'Status', render: (p) => <ModuleStatus {...STATUS[p.status]} />, sortValue: (p) => p.status },
  { key: 'items', label: 'Items', num: true, render: items, sortValue: items },
  { key: 'lead', label: 'Lead', cellClass: 'pb-td-owner', render: (p) => <OwnerCell name={p.lead} />, sortValue: (p) => p.lead },
  { key: 'updated', label: 'Last updated', cellClass: 'pb-td-when', render: (p) => fmtDay(p.updated), sortValue: (p) => p.updated },
]

const tabs: ListTab<Project>[] = (Object.keys(STATUS) as ProjectStatus[]).map((k) => ({
  key: k,
  label: STATUS[k].label,
  match: (p) => p.status === k,
}))

const soon = () => toast('Opening a project arrives in the next phase of the Clavia port.')

export default function ProjectsListScreen() {
  return (
    <ListPage
      module
      title="Projects"
      newLabel="New Project"
      onNew={soon}
      items={SEED_PROJECTS}
      getId={(p) => p.id}
      columns={columns}
      tabs={tabs}
      cols="minmax(190px, 2.2fr) minmax(88px, 1fr) minmax(96px, 1fr) minmax(48px, 1fr) minmax(132px, 1fr) minmax(112px, 1fr) 32px"
      searchPlaceholder="Search projects"
      searchText={(p) => [p.name, p.kind, p.lead, p.description].join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      emptyLabel="No projects yet."
      rowMenu={() => [{ label: 'Open', onSelect: soon }]}
    />
  )
}
