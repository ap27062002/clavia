// The Playbooks list, read from OBJ_lb_playbook.
//
// The tabs are by owner, as the enterprise chat's Playbooks page has them: All, Yours, and
// Shared with you. The status (Published, Draft, Archived) is a second control beside them.
// Both narrow one read of every playbook here, after `canSee` has dropped the ones this
// person may not see: someone else's draft, archive, or a playbook published to a list
// of people they are not on. That is the app's rule, not the platform's (see
// `@/data/playbookAccess`).
//
// Only the owner gets the menu that changes a playbook. Anyone else gets View, Copy Link
// and Clone; Edit with Chat says why it cannot.
//
// Clone and Delete are automations, not row edits. Delete waits out an
// Undo first (deleteWithUndo.ts): the row slides out at once, and the archive
// automation is only called when the six seconds pass — its answer is read
// then, since it may have archived instead of deleting.
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  OWNER_ONLY_CHAT,
  canEdit,
  canSee,
  detailsUrl,
  failureMessage,
  useAllPlaybooks,
  useArchivePlaybook,
  usePlaybookClauseCounts,
  useRefresh,
  useSignedInUser,
  useUserNames,
  userLabel,
  ENTITY,
  type PlaybookRow,
  type PlaybookStatus,
} from '@/data'
import PopMenu from '@/clavia/chat/PopMenu'
import { useClonePlaybook } from '@/clavia/playbooks/useClonePlaybook'
import PublishPlaybookFromList from '@/clavia/playbooks/PublishPlaybookFromList'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { useConfirmDeletePlaybook } from '@/clavia/playbooks/ConfirmDeletePlaybook'
import { DocStatus, NameCell, OwnerCell } from '@/clavia/shared/cells'
import { whenOf } from '@/clavia/playbooks/playbookModel'
import NewPlaybookDialog from '@/clavia/playbooks/NewPlaybookDialog'
import { deleteWithUndo, playbookRow, useHiddenPlaybooks } from '@/clavia/playbooks/deleteWithUndo'

/** A row as the table reads it: the stored row plus what had to be looked up. */
interface Row extends PlaybookRow {
  ownerName: string
  updatedByName: string
  clauseCount: number | undefined
}

const STATUSES: { key: PlaybookStatus | 'any'; label: string }[] = [
  { key: 'any', label: 'Any status' },
  { key: 'live', label: 'Published' },
  { key: 'draft', label: 'Draft' },
  { key: 'archived', label: 'Archived' },
]

const CHEV = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)

export default function PlaybooksListScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('all')
  const [status, setStatus] = useState<PlaybookStatus | 'any'>('any')
  const [statusAt, setStatusAt] = useState<HTMLElement | null>(null)
  const [newAt, setNewAt] = useState<HTMLElement | null>(null)
  const [publishKey, setPublishKey] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const me = useSignedInUser()
  const { clone } = useClonePlaybook()

  // a playbook waiting out its Undo is gone from the table and from the counts, and one
  // this person may not see is never in either
  const hidden = useHiddenPlaybooks()
  const { playbooks: every, loading: loadingRows, error } = useAllPlaybooks()
  const loading = loadingRows || me.loading
  const playbooks = useMemo(
    () => (me.loading ? [] : every.filter((p) => !hidden.has(p.playbook_key) && canSee(p, me.userId))),
    [every, hidden, me.loading, me.userId],
  )
  // the owner and the last editor are the platform's own stamps on the row, by user id
  const { names } = useUserNames(playbooks.flatMap((p) => [p.ownerUserId, p.lastModifiedBy]))

  const { archive } = useArchivePlaybook()
  const refresh = useRefresh()

  const keys = useMemo(() => playbooks.map((p) => p.playbook_key), [playbooks])
  const { counts: clauseCounts } = usePlaybookClauseCounts(keys)

  const rows = useMemo<Row[]>(
    () =>
      playbooks.map((p) => ({
        ...p,
        ownerName: userLabel(names, p.ownerUserId),
        updatedByName: userLabel(names, p.lastModifiedBy),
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
        // the marker is how Delete finds the row to slide out; ListPage's rows carry no id
        render: (p) => (
          <>
            <NameCell name={p.name || 'Untitled playbook'} />
            <i hidden data-pb-key={p.playbook_key} />
          </>
        ),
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
        render: (p) =>
          p.updated_at ? (
            <span title={`Last updated by ${p.updatedByName}`}>
              {whenOf(p.updated_at)}
              <span className="pb-td-by"> · {p.updatedByName}</span>
            </span>
          ) : (
            ''
          ),
        sortValue: (p) => p.updated_at ?? 0,
      },
    ],
    [],
  )

  const tabs = useMemo<ListTab<Row>[]>(
    () => [
      { key: 'yours', label: 'Yours', match: (p) => canEdit(p, me.userId) },
      { key: 'shared', label: 'Shared with you', match: (p) => !canEdit(p, me.userId) },
    ],
    [me.userId],
  )
  const ofStatus = (p: Row) => status === 'any' || (p.status ?? 'draft') === status
  const allTabs = [{ key: 'all', match: () => true } as Pick<ListTab<Row>, 'key' | 'match'>, ...tabs]

  // Clone, from the list: someone else's copies the version they can see, the published one
  const onClone = (row: Row) =>
    void clone({
      playbookKey: row.playbook_key,
      name: row.name,
      fromVersion: canEdit(row, me.userId) ? undefined : (row.published_version ?? undefined),
    })
  const copyLink = (row: Row) =>
    row.unique_name &&
    void navigator.clipboard?.writeText(detailsUrl(row.unique_name)).then(
      () => toast('Link copied.'),
      () => toast('Could not reach the clipboard.'),
    )

  const confirmDelete = useConfirmDeletePlaybook()
  const onDelete = (row: Row) =>
    deleteWithUndo({
      key: row.playbook_key,
      name: row.name,
      archive,
      refresh,
      row: playbookRow(row.playbook_key),
    })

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

  const statusLine = error ? (
    <p className="pb-empty mx-alt">
      These playbooks could not be loaded. Check your connection and try again.
    </p>
  ) : loading ? (
    <p className="pb-empty mx-alt">Loading playbooks…</p>
  ) : null

  const emptyLabel =
    tab === 'shared' && status === 'any'
      ? 'Nobody has shared a playbook with you yet. One published to the workspace, or to you, shows here.'
      : status === 'live'
        ? 'Nothing is published yet. Publish a draft and reviews will start using it.'
        : status === 'draft'
          ? 'No drafts. New Playbook starts one.'
          : status === 'archived'
            ? 'Nothing is archived.'
            : 'No playbooks yet. New Playbook sets out the positions Clavia checks a contract against.'
  const emptyTitle =
    tab === 'shared' && status === 'any'
      ? 'Nothing shared with you'
      : status === 'live'
        ? 'Nothing published'
        : status === 'draft'
          ? 'No drafts'
          : status === 'archived'
            ? 'Nothing archived'
            : 'No playbooks yet'

  const controls = (
    <div className="mx-drops pb-status-drop">
      <button
        className={`mx-dd${status !== 'any' ? ' is-on' : ''}`}
        type="button"
        aria-haspopup="menu"
        aria-expanded={!!statusAt}
        onClick={(e) => {
          e.stopPropagation()
          const el = e.currentTarget
          setStatusAt((a) => (a ? null : el))
        }}
      >
        {STATUSES.find((x) => x.key === status)!.label}
        <span className="mx-dd-c">{CHEV}</span>
      </button>
    </div>
  )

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
      controls={controls}
      where={ofStatus}
      tabCount={(t) => rows.filter((r) => ofStatus(r) && (allTabs.find((x) => x.key === t.key)?.match(r) ?? true)).length}
      status={statusLine}
      searchPlaceholder="Search playbooks"
      searchText={(p) => [p.name, p.ownerName, p.description].filter(Boolean).join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      rowHref={(p) => `/playbooks/${p.playbook_key}`}
      emptyLabel={emptyLabel}
      emptyIcon="book"
      emptyTitle={emptyTitle}
      // the header's own New Playbook, so the menu opens where it always does
      emptyAction={
        tab === 'shared' || status === 'archived' || status === 'live'
          ? undefined
          : { label: 'New Playbook', onClick: () => setNewAt(document.querySelector<HTMLElement>('.pb-head .pb-new')) }
      }
      // The reference's menu (playbooks.js pbMenu), split by owner as the enterprise chat
      // splits it. The owner: View, Edit with Chat, Rename, Publish, Copy Link once there is
      // a link, Clone, Archive, then Delete below a rule. Anyone else: View, Edit with Chat
      // (which says why it cannot), Copy Link and Clone. Edit with Chat and Rename open the
      // playbook and ask its panel to do what its own header does (see `PlaybookArtifact`).
      rowMenu={(row) => {
        const view = { label: 'View', icon: 'look' as const, onSelect: (r: Row) => navigate(`/playbooks/${r.playbook_key}`) }
        const link = row.unique_name ? [{ label: 'Copy Link', icon: 'share' as const, onSelect: (r: Row) => void copyLink(r) }] : []
        const cloneItem = { label: 'Clone', icon: 'copy' as const, onSelect: (r: Row) => onClone(r) }
        if (!canEdit(row, me.userId))
          return [
            view,
            { label: 'Edit with Chat', icon: 'rename', onSelect: () => void toast(OWNER_ONLY_CHAT) },
            ...link,
            cloneItem,
          ]
        return [
          view,
          { label: 'Edit with Chat', icon: 'rename', onSelect: (r) => navigate(`/playbooks/${r.playbook_key}`, { state: { then: 'edit' } }) },
          { label: 'Rename', icon: 'retitle', onSelect: (r) => navigate(`/playbooks/${r.playbook_key}`, { state: { then: 'rename' } }) },
          ...(row.status === 'archived' ? [] : [{ label: 'Publish', icon: 'open' as const, onSelect: (r: Row) => setPublishKey(r.playbook_key) }]),
          ...link,
          cloneItem,
          ...(row.status === 'archived'
            ? [{ label: 'Restore to drafts', icon: 'retry' as const, onSelect: (r: Row) => void onArchive(r, 'unarchive') }]
            : [{ label: 'Archive', icon: 'archive' as const, onSelect: (r: Row) => void onArchive(r, 'archive') }]),
          { label: 'Delete', icon: 'trash', onSelect: (r) => confirmDelete.ask(r.name, () => onDelete(r)), danger: true, separator: true },
        ]
      }}
    >
      <NewPlaybookDialog anchor={newAt} onClose={() => setNewAt(null)} />
      {confirmDelete.dialog}
      {statusAt && (
        <PopMenu
          anchor={statusAt}
          onClose={() => setStatusAt(null)}
          items={STATUSES.map((x) => ({ label: x.label, tick: x.key === status, run: () => setStatus(x.key) }))}
        />
      )}
      {publishKey && <PublishPlaybookFromList playbookKey={publishKey} onClose={() => setPublishKey(null)} />}
    </ListPage>
  )
}
