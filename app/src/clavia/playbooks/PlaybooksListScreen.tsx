// The Playbooks list, read from OBJ_lb_playbook.
//
// The tabs are by owner, as the enterprise chat's Playbooks page has them: All, Yours, and
// Shared with you. The status (Published, Draft, Archived) is a second control beside them.
// Both narrow one read of every playbook here, after `canSee` has dropped the ones this
// person may not see: someone else's draft, archive, or a playbook published to a list
// of people they are not on. That is the app's rule, not the platform's (see
// `@/data/playbookAccess`).
//
// The row menu is the enterprise chat's (ArtifactRowMenu), by role: the owner gets Edit
// with chat, Copy link, Clone, then Delete below a rule; anyone else Copy link and Clone.
// A row opens as there: your own playbook in its chat, with the playbook beside it, and
// someone else's on its own page, read-only. Each row marks whether it is Shared or Private
// with the Playbooks page's icon, after when it was updated.
//
// Clone and Delete are automations, not row edits. Delete waits out an
// Undo first (deleteWithUndo.ts): the row slides out at once, and the archive
// automation is only called when the six seconds pass — its answer is read
// then, since it may have archived instead of deleting.
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  canEdit,
  canSee,
  copyPlaybookListLink,
  copyPlaybookPageLink,
  rowOpensAt,
  sharingOf,
  useAllPlaybooks,
  ENTITY,
  failureMessage,
  useArchivePlaybook,
  usePlaybookClauseCounts,
  useRefresh,
  useSignedInUser,
  useUserNames,
  userLabel,
  type PlaybookRow,
  type PlaybookStatus,
} from '@/data'
import PopMenu, { MI } from '@/clavia/chat/PopMenu'
import { useClonePlaybook } from '@/clavia/playbooks/useClonePlaybook'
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
        // the reference's pbWhen: "Today, 16:40", "Yesterday, 09:12", else "24 Sept"; then
        // who can see it, as the enterprise chat's Playbooks page marks it after owner and
        // time: a lock while it is the owner's alone, people once it is shared. A workspace
        // audience is a group grant there, so it reads as Shared too, never as Organization.
        render: (p) => (
          <>
            {p.updated_at ? (
              <span title={`Last updated by ${p.updatedByName}`}>
                {whenOf(p.updated_at)}
                <span className="pb-td-by"> · {p.updatedByName}</span>
              </span>
            ) : null}
            <span className="pb-access" role="img" aria-label={sharingOf(p)} title={sharingOf(p)}>
              <MI g={sharingOf(p) === 'Shared' ? 'share' : 'lock'} />
            </span>
          </>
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
  // Copy link is always offered, as there: a published playbook's link page, and before that
  // the playbook's own page — where a row of it opens (the enterprise chat copies its preview).
  // Nothing is toasted: the item says Copied in its place (`done`), or stays as it was
  const copyLink = (row: Row) =>
    row.unique_name ? copyPlaybookListLink(row.unique_name, () => {}) : copyPlaybookPageLink(row.playbook_key, () => {})
  // a row opens as the enterprise chat's does (ArtifactsManager): your own in its chat, and
  // anyone else's published one on its Details page — the page its link opens
  const openRow = (row: Row) => {
    const { path, edit } = rowOpensAt(row, me.userId)
    // the link page leads with Back to here when a row opened it (isFromArtifactPage there)
    navigate(path, edit ? { state: { then: 'edit' } } : { state: { fromList: true } })
  }

  // An archived playbook's only way back to drafts (the parity pass dropped Archive from this
  // menu, since Delete archives; nothing else offers the way back)
  const [restoring, setRestoring] = useState(false)
  const restoreToDrafts = async (row: Row) => {
    if (restoring) return
    setRestoring(true)
    try {
      await archive({ playbookKey: row.playbook_key, action: 'unarchive' })
      refresh(ENTITY.playbook)
      toast('Back in drafts.')
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be changed.'))
    } finally {
      setRestoring(false)
    }
  }

  const confirmDelete = useConfirmDeletePlaybook()
  const onDelete = (row: Row) =>
    deleteWithUndo({
      key: row.playbook_key,
      name: row.name,
      archive,
      refresh,
      row: playbookRow(row.playbook_key),
    })

  const statusLine = error ? (
    <p className="pb-empty mx-alt">
      These playbooks could not be loaded. Check your connection and try again.
    </p>
  ) : loading ? (
    <p className="pb-empty mx-alt">Loading playbooks…</p>
  ) : null

  // With no status chosen, every tab says what the enterprise chat's Playbooks page says when
  // it has none; the status views are this app's own and keep their words
  const emptyLabel =
    status === 'any'
      ? 'Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews'
      : status === 'live'
        ? 'Nothing is published yet. Publish a draft and reviews will start using it.'
        : status === 'draft'
          ? 'No drafts. New Playbook starts one.'
          : 'Nothing is archived.'
  const emptyTitle =
    status === 'any'
      ? 'Create a Playbook'
      : status === 'live'
        ? 'Nothing published'
        : status === 'draft'
          ? 'No drafts'
          : 'Nothing archived'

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
      // the Playbooks page's own search box says just this ("Search artifacts..." is a hidden one)
      searchPlaceholder="Search"
      searchText={(p) => [p.name, p.ownerName, p.description].filter(Boolean).join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      onOpen={openRow}
      emptyLabel={emptyLabel}
      emptyIcon="book"
      emptyTitle={emptyTitle}
      noMatch={{ title: 'No match found', line: 'This search yielded no results. Refine and search.', clear: 'Clear Search' }}
      // the header's own New Playbook, so the menu opens where it always does
      emptyAction={
        status === 'archived' || status === 'live'
          ? undefined
          : { label: 'New Playbook', onClick: () => setNewAt(document.querySelector<HTMLElement>('.pb-head .pb-new')) }
      }
      // The enterprise chat's row menu (ArtifactRowMenu), by role. The owner: Edit with chat,
      // Copy link, Clone, then Delete below a rule. Anyone else: Copy link and Clone — Edit
      // with chat is not there for them at all. Edit with chat opens the playbook and asks its
      // panel to do what its own header button does (see `PlaybookArtifact`).
      rowMenu={(row) => {
        // the Playbooks page's words: Copy Link, then Copied in its place, the menu left open
        const link = { label: 'Copy Link', icon: 'share' as const, done: 'Copied', onSelect: (r: Row) => copyLink(r) }
        const cloneItem = { label: 'Clone', icon: 'copy' as const, onSelect: (r: Row) => onClone(r) }
        if (!canEdit(row, me.userId)) return [link, cloneItem]
        return [
          { label: 'Edit with chat', icon: 'rename', onSelect: (r) => navigate(`/playbooks/${r.playbook_key}`, { state: { then: 'edit' } }) },
          link,
          cloneItem,
          ...(row.status === 'archived'
            ? [{ label: 'Restore to drafts', icon: 'retry' as const, onSelect: (r: Row) => void restoreToDrafts(r) }]
            : []),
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
    </ListPage>
  )
}
