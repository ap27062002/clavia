// Projects: a project gathers what already lives elsewhere in the app — vaults,
// playbooks, contracts — and the chats held about them. ProjectPage is one.
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import type { Project, ProjectStatus } from '@/clavia/data/projects'
import { useProjectStore } from '@/clavia/data/projectStore'
import { pbUid } from '@/clavia/data/playbookStore'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { ModuleStatus, NameCell, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import { useSignedInName } from '@/data/signedInName'
import { StatusGlyph, type StatusMark } from '@/clavia/icons'
import { WaysMenu, useMenuAnchor } from '@/clavia/shared/Menus'

export const PROJECT_STATUS: Record<ProjectStatus, { label: string; color: string; mark: StatusMark }> = {
  active: { label: 'Active', color: '#3A8457', mark: 'half' },
  hold: { label: 'On Hold', color: '#7C8AA0', mark: 'paused' },
  closed: { label: 'Closed', color: '#B5B0A7', mark: 'done' },
}

/** The status, as a button that changes it (the reference's mxStatusBtn). */
export function StatusMenu({ p }: { p: Project }) {
  const update = useProjectStore((s) => s.update)
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button type="button" className="cv-bare" aria-label="Change Status" aria-haspopup="menu" onClick={toggle}>
        <ModuleStatus {...PROJECT_STATUS[p.status]} />
      </button>
      {anchor && (
        <WaysMenu
          small
          anchor={anchor}
          onClose={close}
          ways={(Object.keys(PROJECT_STATUS) as ProjectStatus[]).map((k) => ({
            key: k,
            name: PROJECT_STATUS[k].label,
            on: k === p.status,
            icon: (
              <span className="mx-st-mi" style={{ color: PROJECT_STATUS[k].color }}>
                <StatusGlyph mark={PROJECT_STATUS[k].mark} />
              </span>
            ),
          }))}
          onPick={(k) => update(p.id, (x) => void (x.status = k as ProjectStatus))}
        />
      )}
    </>
  )
}

const count = (p: Project) => p.vaults.length + p.playbooks.length + p.requests.length + p.chats.length

const columns: ListColumn<Project>[] = [
  { key: 'name', label: 'Name', cellClass: 'pb-td-name', render: (p) => <NameCell name={p.name || 'Untitled project'} tile="proj" />, sortValue: (p) => p.name.toLowerCase() },
  { key: 'kind', label: 'Type', render: (p) => p.kind, sortValue: (p) => p.kind },
  { key: 'status', label: 'Status', render: (p) => <StatusMenu p={p} />, sortValue: (p) => p.status },
  { key: 'items', label: 'Items', num: true, render: count, sortValue: count },
  { key: 'lead', label: 'Lead', cellClass: 'pb-td-owner', render: (p) => <OwnerCell name={p.lead} />, sortValue: (p) => p.lead },
  { key: 'updated', label: 'Last updated', cellClass: 'pb-td-when', render: (p) => fmtDay(p.updated), sortValue: (p) => p.updated },
]

const tabs: ListTab<Project>[] = (Object.keys(PROJECT_STATUS) as ProjectStatus[]).map((k) => ({
  key: k,
  label: PROJECT_STATUS[k].label,
  match: (p) => p.status === k,
}))

export default function ProjectsListScreen() {
  const projects = useProjectStore((s) => s.projects)
  const add = useProjectStore((s) => s.add)
  const remove = useProjectStore((s) => s.remove)
  const navigate = useNavigate()
  const me = useSignedInName()
  // a new project is a page with its name waiting to be typed, not a form
  const create = () => {
    const id = pbUid('proj')
    add({ id, name: '', kind: 'Matter', status: 'active', lead: me, updated: new Date().toISOString(), description: '', vaults: [], playbooks: [], requests: [], chats: [] })
    navigate(`/projects/${id}`)
  }
  return (
    <ListPage
      module
      title="Projects"
      newLabel="New Project"
      onNew={create}
      items={projects}
      getId={(p) => p.id}
      columns={columns}
      tabs={tabs}
      cols="minmax(190px, 2.2fr) minmax(88px, 1fr) minmax(96px, 1fr) minmax(48px, 1fr) minmax(132px, 1fr) minmax(112px, 1fr) 32px"
      searchPlaceholder="Search projects"
      searchText={(p) => [p.name, p.kind, p.lead, p.description].join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      rowHref={(p) => `/projects/${p.id}`}
      emptyLabel="No projects yet."
      rowMenu={() => [
        { label: 'Open', onSelect: (p) => navigate(`/projects/${p.id}`) },
        {
          label: 'Delete',
          danger: true,
          separator: true,
          onSelect: (p) => {
            remove(p.id)
            toast(`Deleted “${p.name || 'Untitled project'}”`, { action: { label: 'Undo', onClick: () => add(p) } })
          },
        },
      ]}
    />
  )
}
