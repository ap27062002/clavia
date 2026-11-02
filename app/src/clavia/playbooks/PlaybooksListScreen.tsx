// The Playbooks list, read from OBJ_lb_playbook.
//
// The tabs are by owner, as the enterprise chat's Playbooks page has them: All, Yours, and
// Shared with you. The status (Published, Draft, Archived) is a second control beside them.
// Both narrow one read of every playbook here, after `canSee` has dropped the ones this
// person may not see: someone else's draft, archive, or a playbook published to a list
// of people they are not on. That is the app's rule, not the platform's (see
// `@/data/playbookAccess`).
//
// The row menu is the prototype's (playbooks.js pbMenu), on every row: View, Edit with Chat,
// Rename, Share, Duplicate, and Delete below a rule. On a playbook someone else owns, Edit
// with Chat, Rename, Share and Delete are there but greyed, with the reason as the tooltip:
// only the owner changes a playbook. A row opens as before: your own playbook in its chat, with the playbook beside it, and
// someone else's on its own page, read-only.
// Last updated is the date alone.
//
// A playbook deleted from its own page waits out an Undo (deleteWithUndo.ts), and is gone
// from this table meanwhile.
import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  ENTITY,
  OWNER_ONLY_CHAT,
  failureMessage,
  canSee,
  isOwner,
  playbookPath,
  rowOpensAt,
  sharingOn,
  useAllPlaybooks,
  useArchivePlaybook,
  useDuplicatePlaybook,
  usePlaybookClauseCounts,
  useRefresh,
  useSignedInUser,
  useUserNames,
  userLabel,
  type PlaybookRow,
  type PlaybookStatus,
} from '@/data'
import PopMenu from '@/clavia/chat/PopMenu'
import ListPage, { type ListColumn, type ListMenuItem, type ListTab } from '@/clavia/shared/ListPage'
import { DocStatus, NameCell, OwnerCell } from '@/clavia/shared/cells'
import { whenOf } from '@/clavia/playbooks/playbookModel'
import NewPlaybookDialog from '@/clavia/playbooks/NewPlaybookDialog'
import { pbThreadId } from '@/clavia/playbooks/playbookChat'
import { deleteWithUndo, flash, playbookRow, useHiddenPlaybooks } from '@/clavia/playbooks/deleteWithUndo'
import { useConfirmDeletePlaybook } from '@/clavia/playbooks/ConfirmDeletePlaybook'
import { inStatusView, NOT_FOR_ARCHIVED } from '@/clavia/playbooks/playbookListRules'
import { clonedName } from '@/clavia/playbooks/useClonePlaybook'
import { RenamePlaybookDialog, SharePlaybookDialog } from '@/clavia/playbooks/playbookRowDialogs'
import { toast } from 'sonner'

// the playbook chat made ready while the list is on screen (CopilotWarm)
const CopilotWarm = lazy(() => import('@/clavia/playbooks/CopilotWarm'))

/** A row as the table reads it: the stored row plus what had to be looked up. */
interface Row extends PlaybookRow {
  ownerName: string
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
  const [renaming, setRenaming] = useState<Row | null>(null)
  const [sharingKey, setSharingKey] = useState<string | null>(null)
  const { duplicate } = useDuplicatePlaybook()
  const { archive } = useArchivePlaybook()
  const refresh = useRefresh()
  const confirmDelete = useConfirmDeletePlaybook()
  const closeShare = useCallback(() => setSharingKey(null), [])
  // after the list is drawn, so the warm-up never slows the list itself
  const [warm, setWarm] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setWarm(true), 300)
    return () => clearTimeout(t)
  }, [])

  // a playbook waiting out its Undo is gone from the table and from the counts, and one
  // this person may not see is never in either. While the app's settings turn sharing off,
  // only your own are listed, as the enterprise chat's page lists only "my-artifacts" then
  const hidden = useHiddenPlaybooks()
  const { playbooks: every, loading: loadingRows, error } = useAllPlaybooks()
  const loading = loadingRows || me.loading
  const sharing = sharingOn()
  const playbooks = useMemo(
    () =>
      me.loading
        ? []
        : every.filter((p) => !hidden.has(p.playbook_key) && (sharing ? canSee(p, me.userId) : isOwner(p, me.userId))),
    [every, hidden, me.loading, me.userId, sharing],
  )
  // the owner and the last editor are the platform's own stamps on the row, by user id
  const { names } = useUserNames(playbooks.map((p) => p.ownerUserId))

  const keys = useMemo(() => playbooks.map((p) => p.playbook_key), [playbooks])
  const { counts: clauseCounts } = usePlaybookClauseCounts(keys)

  const rows = useMemo<Row[]>(
    () =>
      playbooks.map((p) => ({
        ...p,
        ownerName: userLabel(names, p.ownerUserId),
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
        // the reference's pbWhen: "Today, 16:40", "Yesterday, 09:12", else "24 Sept"; the date
        // alone, as the prototype's list has it — no editor's name, no Shared / Private mark
        render: (p) => (p.updated_at ? whenOf(p.updated_at) : null),
        sortValue: (p) => p.updated_at ?? 0,
      },
    ],
    [],
  )

  const tabs = useMemo<ListTab<Row>[]>(
    () => [
      { key: 'yours', label: 'Yours', match: (p) => isOwner(p, me.userId) },
      { key: 'shared', label: 'Shared with you', match: (p) => !isOwner(p, me.userId) },
    ],
    [me.userId],
  )
  const ofStatus = (p: Row) => inStatusView(status, p.status)
  const allTabs = [{ key: 'all', match: () => true } as Pick<ListTab<Row>, 'key' | 'match'>, ...tabs]

  // View: the playbook on its own page, never its chat — your own at its key, anyone else's
  // where a row of it opens (its Details page once published)
  const view = (row: Row) =>
    navigate(isOwner(row, me.userId) ? playbookPath(row.playbook_key) : rowOpensAt(row, me.userId).path, {
      state: { fromList: true },
    })
  // A ROW OPENS THE PLAYBOOK, exactly as View does (LB-221). It used to open your own in its
  // chat, so clicking a playbook in a list of playbooks landed in a conversation instead of on
  // the playbook. The chat is one choice away, on Edit with Chat in the row menu and in the
  // playbook's own header.
  const openRow = view
  // Edit with Chat: straight into its chat, the playbook docked beside it (ThreadScreen opens it)
  const editWithChat = (row: Row) => navigate(`/chat/${pbThreadId(row.playbook_key)}`)
  // Duplicate, the prototype's way: "<name> copy" lands under the list's newest and glows, and
  // the list stays on screen. Anyone but the owner copies the version published, the only one
  // they were shown (the duplicate automation refuses them the draft).
  const duplicateRow = async (row: Row) => {
    try {
      const result = await duplicate({
        sourcePlaybookKey: row.playbook_key,
        name: clonedName(row.name),
        fromVersion: isOwner(row, me.userId) ? undefined : (row.published_version ?? undefined),
      })
      await refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
      if (result.playbook_key) flash(result.playbook_key)
    } catch (failure) {
      toast(failureMessage(failure, "Couldn't duplicate this playbook. Try again."))
    }
  }
  // Delete asks first (ConfirmDeletePlaybook), then the row slides out with Undo, as on its page
  const deleteRow = (row: Row) =>
    confirmDelete.ask(row.name, () =>
      deleteWithUndo({ key: row.playbook_key, name: row.name, archive, refresh, row: playbookRow(row.playbook_key) }),
    )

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
      // drawn 25 at a time as you scroll; the read stays whole so search, sort and the tab
      // counts still see every playbook
      revealBy={25}
      columns={columns}
      tabs={tabs}
      // the owner tabs go while sharing is off (their b_q70cP is hidden then)
      hideTabs={!sharing}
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
      noMatchLine="No playbook matches that search."
      // the header's own New Playbook, so the menu opens where it always does
      emptyAction={
        status === 'archived' || status === 'live'
          ? undefined
          : { label: 'New Playbook', onClick: () => setNewAt(document.querySelector<HTMLElement>('.pb-head .pb-new')) }
      }
      // the prototype's pbMenu, the same six on every row; what only the owner may do is greyed
      // for anyone else, with why
      rowMenu={(row) => {
        const mine = isOwner(row, me.userId)
        const notMine = (why: string) => (mine ? {} : { disabled: true, why })
        const archived = row.status === 'archived'
        const items: ListMenuItem<Row>[] = [
          { label: 'View', icon: 'look', onSelect: view },
          { label: 'Edit with Chat', icon: 'rename', onSelect: editWithChat, ...notMine(OWNER_ONLY_CHAT) },
          { label: 'Rename', icon: 'retitle', onSelect: setRenaming, ...notMine('Only the owner can rename this playbook.') },
          {
            label: 'Share',
            icon: 'share',
            onSelect: (r) => setSharingKey(r.playbook_key),
            ...(mine && !sharing ? { disabled: true, why: 'Sharing is turned off for this app.' } : notMine('Only the owner can share this playbook.')),
          },
          { label: 'Duplicate', icon: 'copy', onSelect: (r) => void duplicateRow(r) },
          { label: 'Delete', icon: 'trash', danger: true, separator: true, onSelect: deleteRow, ...notMine('Only the owner can delete this playbook.') },
        ]
        // an archived playbook is restored from its own page before it is edited or shared (PB-10)
        return archived ? items.filter((it) => !NOT_FOR_ARCHIVED.has(it.label)) : items
      }}
    >
      <NewPlaybookDialog anchor={newAt} onClose={() => setNewAt(null)} />
      {renaming && <RenamePlaybookDialog row={renaming} onClose={() => setRenaming(null)} />}
      {sharingKey && <SharePlaybookDialog playbookKey={sharingKey} onClose={closeShare} />}
      {confirmDelete.dialog}
      {warm && (
        <Suspense fallback={null}>
          <CopilotWarm />
        </Suspense>
      )}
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
