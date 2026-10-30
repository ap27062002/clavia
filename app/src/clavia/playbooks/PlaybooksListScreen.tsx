// The Playbooks list, read from OBJ_lb_playbook.
//
// The status tab narrows the read on the SERVER — the tab is held here rather
// than inside the card because the fetch needs it before the table is drawn. The
// tab counts come from a second read of every playbook, since a list holding
// only the selected tab's rows cannot count the others.
//
// Duplicate and Delete are automations, not row edits. Delete is the one to be
// careful with: the archive automation answers `success: true` and
// `downgraded_to: "archive"` when a playbook an open contract still uses cannot
// be deleted, so the toast has to read what actually happened. A flat "Deleted"
// there would be a lie someone acts on.
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  failureMessage,
  useAllPlaybooks,
  useArchivePlaybook,
  useDuplicatePlaybook,
  useMemberNames,
  usePlaybookClauseCounts,
  usePlaybooks,
  useRefresh,
  ENTITY,
  type PlaybookRow,
  type PlaybookStatus,
} from '@/data'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { DocStatus, NameCell, OwnerCell } from '@/clavia/shared/cells'
import { whenOf } from '@/clavia/playbooks/playbookModel'
import NewPlaybookDialog from '@/clavia/playbooks/NewPlaybookDialog'

/** A row as the table reads it: the stored row plus what had to be looked up. */
interface Row extends PlaybookRow {
  ownerName: string
  clauseCount: number | undefined
}

const tabs: ListTab<Row>[] = [
  { key: 'live', label: 'Published', match: (p) => p.status === 'live' },
  { key: 'draft', label: 'Draft', match: (p) => p.status === 'draft' },
  { key: 'archived', label: 'Archived', match: (p) => p.status === 'archived' },
]

const STATUS_OF: Record<string, PlaybookStatus | undefined> = {
  all: undefined,
  live: 'live',
  draft: 'draft',
  archived: 'archived',
}

export default function PlaybooksListScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('all')
  const [newAt, setNewAt] = useState<HTMLElement | null>(null)
  const [busy, setBusy] = useState(false)

  const { playbooks, loading, error } = usePlaybooks(STATUS_OF[tab])
  const { playbooks: everyPlaybook } = useAllPlaybooks()
  const { names } = useMemberNames()

  const { duplicate } = useDuplicatePlaybook()
  const { archive } = useArchivePlaybook()
  const refresh = useRefresh()

  const keys = useMemo(() => playbooks.map((p) => p.playbook_key), [playbooks])
  const { counts: clauseCounts } = usePlaybookClauseCounts(keys)

  const rows = useMemo<Row[]>(
    () =>
      playbooks.map((p) => ({
        ...p,
        // the stored value is a member key; nobody wants to read `roger-bennett`
        ownerName: (p.owner && names.get(p.owner)) || p.owner || '',
        clauseCount: clauseCounts.get(p.playbook_key),
      })),
    [playbooks, names, clauseCounts],
  )

  const columns = useMemo<ListColumn<Row>[]>(
    () => [
      {
        key: 'name',
        label: 'Name',
        cellClass: 'pb-td-name',
        render: (p) => <NameCell name={p.name || 'Untitled playbook'} />,
        sortValue: (p) => (p.name || '').toLowerCase(),
      },
      {
        key: 'status',
        label: 'Status',
        render: (p) => <DocStatus st={p.status ?? 'draft'} />,
        sortValue: (p) => p.status ?? 'draft',
      },
      {
        key: 'clauses',
        label: 'Clauses',
        num: true,
        // em dash while the one clause read is still in flight, never a 0 that
        // would read as "this playbook is empty"
        render: (p) => p.clauseCount ?? '—',
        sortValue: (p) => p.clauseCount ?? -1,
      },
      {
        key: 'version',
        label: 'Version',
        num: true,
        // a live playbook is known by the version REVIEWS use, which is the
        // published one; a draft has nothing published, so it shows its own
        render: (p) =>
          p.status === 'live' && p.published_version != null
            ? `v${p.published_version}`
            : `v${p.version ?? 1}`,
        sortValue: (p) =>
          p.status === 'live' && p.published_version != null
            ? p.published_version
            : (p.version ?? 1),
      },
      {
        key: 'owner',
        label: 'Owner',
        cellClass: 'pb-td-owner',
        render: (p) => <OwnerCell name={p.ownerName} />,
        sortValue: (p) => p.ownerName.toLowerCase(),
      },
      {
        key: 'updated',
        label: 'Last updated',
        cellClass: 'pb-td-when',
        // the reference's pbWhen: "Today, 16:40", "Yesterday, 09:12", else "24 Sept"
        render: (p) => (p.updated_at ? whenOf(p.updated_at) : ''),
        sortValue: (p) => p.updated_at ?? 0,
      },
    ],
    [],
  )

  const counts = useMemo(() => {
    const by = new Map<string, number>()
    for (const p of everyPlaybook) by.set(p.status ?? 'draft', (by.get(p.status ?? 'draft') ?? 0) + 1)
    return by
  }, [everyPlaybook])

  const onDuplicate = async (row: Row) => {
    if (busy) return
    setBusy(true)
    try {
      const result = await duplicate({
        sourcePlaybookKey: row.playbook_key,
        name: `${row.name || 'Untitled playbook'} copy`,
      })
      refresh(ENTITY.playbook, ENTITY.playbookClause)
      const n = result.clauses_copied ?? 0
      toast(`Copied as a draft${n ? ` with ${n} ${n === 1 ? 'clause' : 'clauses'}` : ''}.`)
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be duplicated.'))
    } finally {
      setBusy(false)
    }
  }

  const onDelete = async (row: Row) => {
    if (busy) return
    setBusy(true)
    try {
      const result = await archive({ playbookKey: row.playbook_key, action: 'delete' })
      refresh(ENTITY.playbook, ENTITY.playbookClause)
      const open = result.open_contracts ?? 0
      // `downgraded_to` is always present, so it is tested for its VALUE
      if (result.downgraded_to === 'archive') {
        toast(
          `“${row.name || 'Untitled playbook'}” was archived, not deleted — ` +
            `${open === 1 ? '1 open contract still uses it' : `${open} open contracts still use it`}.`,
        )
      } else if (result.action_taken === 'delete') {
        toast(`Deleted “${row.name || 'Untitled playbook'}”.`)
      } else {
        toast(result.message || 'Nothing was changed.')
      }
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be deleted.'))
    } finally {
      setBusy(false)
    }
  }

  const onArchive = async (row: Row, action: 'archive' | 'unarchive') => {
    if (busy) return
    setBusy(true)
    try {
      await archive({ playbookKey: row.playbook_key, action })
      refresh(ENTITY.playbook)
      toast(action === 'archive' ? 'Archived. Reviews no longer use it.' : 'Back in drafts.')
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be changed.'))
    } finally {
      setBusy(false)
    }
  }

  const status = error ? (
    <p className="pb-empty mx-alt">
      These playbooks could not be loaded. Check your connection and try again.
    </p>
  ) : loading ? (
    <p className="pb-empty mx-alt">Loading playbooks…</p>
  ) : null

  const emptyLabel =
    tab === 'live'
      ? 'Nothing is published yet. Publish a draft and reviews will start using it.'
      : tab === 'draft'
        ? 'No drafts. New Playbook starts one.'
        : tab === 'archived'
          ? 'Nothing is archived.'
          : 'No playbooks yet. New Playbook sets out the positions Clavia checks a contract against.'

  return (
    <ListPage
      title="Playbooks"
      newLabel="New Playbook"
      onNew={(e) => {
        const el = e.currentTarget
        setNewAt((a) => (a ? null : el))
      }}
      items={rows}
      getId={(p) => p.playbook_key}
      columns={columns}
      tabs={tabs}
      tab={tab}
      onTabChange={setTab}
      tabCount={(t) => (t.key === 'all' ? everyPlaybook.length : (counts.get(t.key) ?? 0))}
      status={status}
      searchPlaceholder="Search playbooks"
      searchText={(p) => [p.name, p.ownerName, p.description].filter(Boolean).join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      rowHref={(p) => `/playbooks/${p.playbook_key}`}
      emptyLabel={emptyLabel}
      emptyIcon="book"
      emptyTitle={tab === 'live' ? 'Nothing published' : tab === 'draft' ? 'No drafts' : tab === 'archived' ? 'Nothing archived' : 'No playbooks yet'}
      // the header's own New Playbook, so the menu opens where it always does
      emptyAction={
        tab === 'archived' || tab === 'live'
          ? undefined
          : { label: 'New Playbook', onClick: () => setNewAt(document.querySelector<HTMLElement>('.pb-head .pb-new')) }
      }
      // The reference's menu (playbooks.js pbMenu): View, Edit with Chat, Rename, Duplicate,
      // then Delete below a rule, each with its glyph. Edit with Chat and Rename open the
      // playbook and ask its panel to do what its own header does (see `PlaybookArtifact`).
      // Archive stays, which the reference does not have. The reference's Share is not here:
      // it opens a sharing dialog that sets who may see a playbook, which nothing here decides.
      rowMenu={(row) => [
        { label: 'View', icon: 'look', onSelect: (r) => navigate(`/playbooks/${r.playbook_key}`) },
        { label: 'Edit with Chat', icon: 'rename', onSelect: (r) => navigate(`/playbooks/${r.playbook_key}`, { state: { then: 'edit' } }) },
        { label: 'Rename', icon: 'retitle', onSelect: (r) => navigate(`/playbooks/${r.playbook_key}`, { state: { then: 'rename' } }) },
        { label: 'Duplicate', icon: 'copy', onSelect: (r) => void onDuplicate(r) },
        ...(row.status === 'archived'
          ? [{ label: 'Restore to drafts', icon: 'retry' as const, onSelect: (r: Row) => void onArchive(r, 'unarchive') }]
          : [{ label: 'Archive', icon: 'archive' as const, onSelect: (r: Row) => void onArchive(r, 'archive') }]),
        { label: 'Delete', icon: 'trash', onSelect: (r) => void onDelete(r), danger: true, separator: true },
      ]}
    >
      <NewPlaybookDialog anchor={newAt} onClose={() => setNewAt(null)} />
    </ListPage>
  )
}
