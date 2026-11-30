// The Playbooks list, read from OBJ_lb_playbook.
//
// The tabs are by owner, as the enterprise chat's Playbooks page has them: All, Yours, and
// Shared with you. The status (Published, Draft, Archived) is a second control beside them.
// Both narrow one read of every playbook here, after `canSee` has dropped the ones this
// person may not see: someone else's draft, archive, or a playbook published to a list
// of people they are not on. That is the app's rule, not the platform's (see
// `@/data/playbookAccess`).
//
// The row menu is the prototype's (playbooks.js pbMenu) with Copy Link and Download kept:
// View, Edit with Chat, Rename, Share, Duplicate, Copy Link, Download, and Delete below a rule
// (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download). Each item is there only
// for whoever the same action lets in on the playbook's own page (`rowMenuItems`). A row opens
// the playbook, as View does: your own on its page, someone else's where a row of it opens,
// read-only.
//
// New Playbook is drawn only for someone on the Legal side (the Legal access role, `legalAccess`)
// (obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook).
//
// The list says what it could not show (obj-lb-playbook.r.the-list-says-what-went-wrong): a
// refused read's reason in the error line, a dash for a clause count that failed or was cut,
// and a line under the table when the playbook read or the count read was cut. Both reads page
// on to the end, so in the normal case nothing is written under the table: like Intake, the
// list draws 25 rows at a time as you scroll and says nothing of how many (LB-569).
// Last updated is the date alone.
//
// A playbook deleted from its own page waits for the delete's answer (deletePlaybook.ts), and is gone
// from this table meanwhile.
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { lazyWithReload } from '@/lib/lazyWithReload'
import { useNavigate } from 'react-router-dom'

import {
  CLAUSE_COUNT_LIMIT,
  ENTITY,
  canSee,
  isLegalAdmin,
  isOwner,
  mayCreatePlaybook,
  playbookPath,
  rowOpensAt,
  sharingOn,
  useAllPlaybooks,
  useArchivePlaybook,
  useDuplicatePlaybook,
  usePlaybookClauseCounts,
  usePlaybookPublishedVersions,
  useRefresh,
  useSharingConfig,
  useSignedInUser,
  useUserNames,
  personLabel,
  type PlaybookRow,
  type PlaybookStatus,
} from '@/data'
import { SOME_CHAT_RIGHTS, usePlaybooksChatAccess } from '@/data/chatShare'
import PopMenu from '@/clavia/chat/PopMenu'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { DocStatus, NameCell, OwnerCell } from '@/clavia/shared/cells'
import { StatusGlyph, type StatusMark } from '@/clavia/icons'
import { listedVersionNumber, whenOf } from '@/clavia/playbooks/playbookModel'
import NewPlaybookDialog from '@/clavia/playbooks/NewPlaybookDialog'
import { deletePlaybook, flash, playbookRow, useHiddenPlaybooks } from '@/clavia/playbooks/deletePlaybook'
import { useConfirmDeletePlaybook } from '@/clavia/playbooks/ConfirmDeletePlaybook'
import { pbThreadId } from '@/clavia/playbooks/playbookChat'
import { clonedName } from '@/clavia/playbooks/useClonePlaybook'
import { RenamePlaybookDialog, SharePlaybookDialog } from '@/clavia/playbooks/playbookRowDialogs'
import { archiveWords, NOT_CHANGED, unarchiveWords } from '@/clavia/playbooks/playbookTitleMenu'
import {
  clauseCell,
  clauseCountFor,
  copyRowLink,
  downloadsCurrent,
  inStatusView,
  listErrorLine,
  listNotes,
  playbookRowMenu,
  rowMenuItems,
  rowFailureWords,
  runOnce,
  shownName,
  DUPLICATING,
} from '@/clavia/playbooks/playbookListRules'
import { PlaybookDownload } from '@/clavia/playbooks/downloadPlaybook'
import { toast } from 'sonner'
import Ring, { RingWords } from '@/clavia/shared/Ring'

// the playbook chat made ready while the list is on screen (CopilotWarm)
const CopilotWarm = lazyWithReload(() => import('@/clavia/playbooks/CopilotWarm'))

/** A row as the table reads it: the stored row plus what had to be looked up. */
interface Row extends PlaybookRow {
  ownerName: string
  /** a dash when the count is not known for sure (clauseCell) */
  clauseCount: number | '—'
}

const STATUSES: { key: PlaybookStatus | 'any'; label: string }[] = [
  { key: 'any', label: 'Any status' },
  { key: 'live', label: 'Published' },
  { key: 'draft', label: 'Draft' },
  { key: 'archived', label: 'Archived' },
]
// the filter's rows carry the mark each row's Status cell draws (DocStatus); Any status, an empty ring
const STATUS_MARK: Record<PlaybookStatus | 'any', StatusMark> = { any: 'ring', live: 'done', draft: 'half', archived: 'dash' }

const CHEV = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)

export default function PlaybooksListScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('all')
  // A switch of tab shows other rows, so the list starts again at its first row: the page's
  // scroller goes back to the top, as the Intake list does when its filters are cleared
  // (obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time, LB-1283)
  const rootRef = useRef<HTMLDivElement>(null)
  const switchTab = (key: string) => {
    setTab(key)
    rootRef.current?.closest('.view')?.scrollTo({ top: 0 })
  }
  const [status, setStatus] = useState<PlaybookStatus | 'any'>('any')
  const [statusAt, setStatusAt] = useState<HTMLElement | null>(null)
  const [newAt, setNewAt] = useState<HTMLElement | null>(null)
  const me = useSignedInUser()
  // one Download at a time: the row whose file is being made
  const [downloading, setDownloading] = useState<Row | null>(null)
  const [renaming, setRenaming] = useState<Row | null>(null)
  const [sharingKey, setSharingKey] = useState<string | null>(null)
  const closeShare = useCallback(() => setSharingKey(null), [])
  const { duplicate } = useDuplicatePlaybook()
  const duplicatingRef = useRef(false)
  const [duplicating, setDuplicating] = useState(false)
  const { archive } = useArchivePlaybook()
  const refresh = useRefresh()
  const confirmDelete = useConfirmDeletePlaybook()
  // only someone on the Legal side is offered New Playbook (obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook)
  const mayCreate = !me.loading && mayCreatePlaybook(me)
  // after the list is drawn, so the warm-up never slows the list itself
  const [warm, setWarm] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setWarm(true), 300)
    return () => clearTimeout(t)
  }, [])

  // a playbook waiting for its delete's answer is gone from the table and from the counts, and one
  // this person may not see is never in either. While the app's settings turn sharing off,
  // only your own are listed, as the enterprise chat's page lists only "my-artifacts" then
  const hidden = useHiddenPlaybooks()
  const { playbooks: every, loading: loadingRows, error, hasMore: playbooksCut } = useAllPlaybooks()
  const loading = loadingRows || me.loading
  // LB-768: the switch now lives in Settings (`playbookSharing`), read live, so the screens
  // and the agent's tools turn sharing off together
  const sharing = sharingOn(useSharingConfig())
  // a Legal Admin (Legal access + Admin level) sees every playbook, draft and archived too (obj-lb-playbook.r.an-admin-reads-drafts-too)
  const admin = isLegalAdmin(me)
  // anyone the playbook's chat is shared with sees it too (obj-lb-playbook.c.may-see, LB-637),
  // and an Admin/Contributor on it may also Edit with Chat on the row menu
  // (obj-lb-playbook.c.may-edit): the chat is read for every row this person does not own that
  // keeps one, since either rule can need it; a row's own owner never does, so this is never
  // one request per row of the list — one request per distinct chat among the rows that are not
  // this person's own (`usePlaybooksChatAccess`)
  const needsChatCheck = useMemo(
    () => (sharing ? [...new Set(every.filter((p) => !!p.chat_id && !isOwner(p, me.userId)).map((p) => p.chat_id!))] : []),
    [every, sharing, me.userId],
  )
  const { hasChat, rightsFor } = usePlaybooksChatAccess(needsChatCheck, me.userId)
  const playbooks = useMemo(
    () =>
      me.loading
        ? []
        : every.filter(
            (p) =>
              !hidden.has(p.playbook_key) &&
              (sharing
                ? canSee(p, { userId: me.userId, admin, chat: hasChat(p.chat_id) ? SOME_CHAT_RIGHTS : undefined })
                : isOwner(p, me.userId)),
          ),
    [every, hidden, me.loading, me.userId, sharing, admin, hasChat],
  )
  // the owner and the last editor are the platform's own stamps on the row, by user id
  const { lookup } = useUserNames(playbooks.map((p) => p.ownerUserId))

  const keys = useMemo(() => playbooks.map((p) => p.playbook_key), [playbooks])
  const { counts: clauseCounts, loading: countsLoading, error: countsError, complete: countsComplete } = usePlaybookClauseCounts(keys)
  const countRead = useMemo(
    () => ({ loading: countsLoading, error: countsError, complete: countsComplete }),
    [countsLoading, countsError, countsComplete],
  )
  // The version rows of the rows that are not this person's own. Their Clauses figure counts the
  // clauses of the published version they may open — the version the Version cell names — so that
  // figure needs those versions' saved text (obj-lb-playbook.r.the-list-figures, LB-1277). Only the
  // rows that need it are read, so a person looking at their own playbooks makes no version read.
  const othersKeys = useMemo(() => playbooks.filter((p) => !isOwner(p, me.userId)).map((p) => p.playbook_key), [playbooks, me.userId])
  const { versions: publishedVersions, loading: versionsLoading, error: versionsError, complete: versionsComplete } = usePlaybookPublishedVersions(othersKeys)
  // a non-owner's cell is a dash while either read is out, failed or cut: never a number that may
  // be wrong. The owner's own figure is the clause count alone, as it was.
  const otherRead = useMemo(
    () => ({
      loading: countsLoading || versionsLoading,
      error: countsError ?? versionsError,
      complete: countsComplete && versionsComplete,
    }),
    [countsLoading, countsError, countsComplete, versionsLoading, versionsError, versionsComplete],
  )

  const rows = useMemo<Row[]>(
    () =>
      playbooks.map((p) => {
        const mine = isOwner(p, me.userId)
        return {
          ...p,
          ownerName: personLabel(lookup, p.ownerUserId),
          clauseCount: clauseCell(clauseCountFor({ row: p, owner: mine, counts: clauseCounts, versions: publishedVersions }), mine ? countRead : otherRead),
        }
      }),
    [playbooks, lookup, clauseCounts, countRead, publishedVersions, otherRead, me.userId],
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
            <NameCell name={shownName(p.name)} />
            <i hidden data-pb-key={p.playbook_key} />
          </>
        ),
        // by the name on screen: a playbook with none sorts as Untitled playbook, under U (LB-1278)
        sortValue: (p) => shownName(p.name).toLowerCase(),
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
        // a dash while the one clause read is out, when it failed or was cut: never a
        // number that may be wrong
        // still being counted: the ring, not the dash a failed count shows (LB-571)
        render: (p) => (p.clauseCount === '—' && countsLoading ? <Ring label="Counting…" /> : p.clauseCount),
        sortValue: (p) => (p.clauseCount === '—' ? -1 : p.clauseCount),
      },
      {
        key: 'version',
        label: 'Version',
        num: true,
        // a live playbook is known by the version REVIEWS use, which is the
        // published one; a draft has nothing published, so it shows its own.
        // The read-only canvas's own version mark reads this same number, through
        // `listedVersionNumber` (LB-1277)
        render: (p) => `v${listedVersionNumber(p)}`,
        sortValue: listedVersionNumber,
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
    // the Clauses cell reads countsLoading, so a finished count redraws the dash or the ring
    [countsLoading],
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

  // View, and a row's own click: the playbook on its own page, never its chat — your own at its
  // key, anyone else's where a row of it opens (its Details page once published, or its own
  // editable page for a Legal Admin, who edits every playbook in place too). LB-221.
  const openRow = (row: Row) =>
    navigate(
      isOwner(row, me.userId)
        ? playbookPath(row.playbook_key)
        : rowOpensAt(row, { userId: me.userId, admin, chat: rightsFor(row.chat_id, row.ownerUserId) }).path,
      { state: { fromList: true } },
    )
  // Edit with Chat: straight into its chat, the playbook docked beside it (ThreadScreen opens it)
  const editWithChat = (row: Row) => navigate(`/chat/${pbThreadId(row.playbook_key)}`)
  // Duplicate keeps the list on screen: "<name> copy" lands as the newest row and glows
  // (obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows). Anyone but the owner copies the
  // version published, the only one they were shown.
  // one copy per click: a second click while the first copy is being made does nothing, and the
  // item reads "Duplicating…" meanwhile, as the title menu's Clone reads "Cloning…"
  const duplicateRow = (row: Row) =>
    runOnce(
      duplicatingRef,
      async () => {
        try {
          const result = await duplicate({
            sourcePlaybookKey: row.playbook_key,
            name: clonedName(row.name),
            fromVersion: isOwner(row, me.userId) ? undefined : (row.published_version ?? undefined),
          })
          await refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
          if (result.playbook_key) flash(result.playbook_key)
        } catch (failure) {
          // a refusal's own words, else the list's sentence (never the browser's "Failed to fetch")
          toast(rowFailureWords(failure, "Couldn't duplicate this playbook. Try again."))
        }
      },
      setDuplicating,
    )
  // Delete asks first, then the row slides out and the delete goes out at once, as on its page
  const deleteRow = (row: Row) =>
    confirmDelete.ask(row.name, () =>
      deletePlaybook({ key: row.playbook_key, name: row.name, archive, refresh, row: playbookRow(row.playbook_key) }),
    )
  // Archive (or Restore on an archived row), for the owner's own row and for a Legal Admin on any
  // row (rowMenuItems: obj-lb-playbook.r.an-admin-reads-drafts-too). No confirm, same as the title
  // menu's own Archive/Restore: the automation runs at once and the toast says what happened.
  const archiveOrRestoreRow = async (row: Row, action: 'archive' | 'unarchive') => {
    try {
      const result = await archive({ playbookKey: row.playbook_key, action })
      const said = action === 'archive' ? archiveWords(result, row.name) : unarchiveWords(result)
      toast(said.words)
      if (said.ok) await refresh(ENTITY.playbook)
    } catch (failure) {
      toast(rowFailureWords(failure, NOT_CHANGED))
    }
  }
  // Copy Link: the row's link on the clipboard, and what happened
  const copyLink = (row: Row) => copyRowLink(row, (words) => toast(words))
  const rowActions = {
    view: openRow,
    'edit-with-chat': editWithChat,
    rename: setRenaming,
    share: (row: Row) => setSharingKey(row.playbook_key),
    duplicate: duplicateRow,
    archive: (row: Row) => void archiveOrRestoreRow(row, 'archive'),
    restore: (row: Row) => void archiveOrRestoreRow(row, 'unarchive'),
    'copy-link': copyLink,
    download: setDownloading,
    delete: deleteRow,
  }

  // a refused read says why, in its own words (listErrorLine)
  const statusLine = error ? (
    <p className="pb-empty mx-alt">{listErrorLine(error)}</p>
  ) : loading ? (
    <div className="pb-loading">
      <RingWords size="md" label="Loading playbooks…" />
    </div>
  ) : null
  // what the table could not show: a cut read, a failed or cut clause count
  const notes = error || loading
    ? []
    : listNotes({ playbooksCut: playbooksCut === true, playbooksLimit: every.length, counts: countRead, clausesLimit: CLAUSE_COUNT_LIMIT })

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
      rootRef={rootRef}
      title="Playbooks"
      newLabel="New Playbook"
      onNew={
        mayCreate
          ? (e) => {
              const el = e.currentTarget
              setNewAt((a) => (a ? null : el))
            }
          : undefined
      }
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
      onTabChange={switchTab}
      controls={controls}
      where={ofStatus}
      tabCount={(t) => rows.filter((r) => ofStatus(r) && (allTabs.find((x) => x.key === t.key)?.match(r) ?? true)).length}
      status={statusLine}
      counting={loading}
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
        !mayCreate || status === 'archived' || status === 'live'
          ? undefined
          : { label: 'New Playbook', onClick: () => setNewAt(document.querySelector<HTMLElement>('.pb-head .pb-new')) }
      }
      footer={
        notes.length > 0 ? (
          <div className="pb-list-notes" role="note">
            {notes.map((n) => (
              <p key={n} className="pb-empty mx-alt">
                {n}
              </p>
            ))}
          </div>
        ) : undefined
      }
      // each item only for whoever may run it (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download)
      rowMenu={(row) =>
        playbookRowMenu<Row>(
          rowMenuItems({ row, me, sharing, chat: isOwner(row, me.userId) ? undefined : rightsFor(row.chat_id, row.ownerUserId) }),
          rowActions,
          duplicating ? { duplicate: DUPLICATING } : {},
        )
      }
    >
      {mayCreate && <NewPlaybookDialog anchor={newAt} onClose={() => setNewAt(null)} />}
      {renaming && <RenamePlaybookDialog row={renaming} onClose={() => setRenaming(null)} />}
      {sharingKey && <SharePlaybookDialog playbookKey={sharingKey} onClose={closeShare} />}
      {confirmDelete.dialog}
      {downloading && (
        <PlaybookDownload
          key={downloading.playbook_key}
          row={downloading}
          mine={downloadsCurrent(downloading, me.userId)}
          onDone={() => setDownloading(null)}
        />
      )}
      {warm && (
        <Suspense fallback={null}>
          <CopilotWarm />
        </Suspense>
      )}
      {statusAt && (
        <PopMenu
          anchor={statusAt}
          onClose={() => setStatusAt(null)}
          items={STATUSES.map((x) => ({
            label: x.label,
            mark: (
              <span className="pb-st-mi" data-st={x.key}>
                <StatusGlyph mark={STATUS_MARK[x.key]} />
              </span>
            ),
            tick: x.key === status,
            run: () => setStatus(x.key),
          }))}
        />
      )}
    </ListPage>
  )
}
