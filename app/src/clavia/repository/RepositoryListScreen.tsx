// The Repository list (feat.repository-list, screen.repository-list): every fully signed
// document the company keeps, one row each, read through `Legal Repository | List`. It replaces
// the Vault, and behaves as the Intake list does (legal-repository-document.r.the-list-loads-
// as-the-intake-list-does): server filters, search and sort, 25 rows a batch as you scroll, and
// everything it shows kept in the address.
//
// The look is the prototype's (prototype/src/repository.js rpList), built from the Intake list's
// own parts: its chips and their menus, its table classes, its empty, loading and error states.
//
// Upload (feat.repository-add) opens the Upload menu; the upload is kept by RepositoryUploads.tsx,
// around the Shell's pages, and its corner card (UploadCornerCard.tsx) shows on this list only.
//
// NOT IN THIS SLICE, and drawn off: a row's or a group's Download and Delete
// (feat.repository-download-and-delete), and the SharePoint and Google Drive pickers. The details
// page is a placeholder (RepositoryDocumentPage).
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import {
  END_WINDOWS,
  END_WINDOW_LABEL,
  NO_FILTERS,
  REPOSITORY_LIST,
  REPOSITORY_PAGE_SIZE,
  SOURCE_LABEL,
  STATUS_LABEL,
  TYPE_LABEL,
  activeFilterCount,
  chipLabel,
  endDateValues,
  formatDay,
  isNoCounterparty,
  listParams,
  NO_COUNTERPARTY,
  orBlank,
  rangeLabel,
  readRepositoryUrl,
  todayIso,
  useRepositoryDelete,
  useRepositoryDownload,
  useRepositoryList,
  writeRepositoryUrl,
  type EndWindow,
  type RepositoryFacet,
  type RepositoryFilters,
  type RepositoryGroup,
  type RepositoryGroupBy,
  type RepositoryList,
  type RepositoryRow,
  type RepositoryUrlState,
} from '@/data/repository'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import EmptyState from '@/clavia/shared/EmptyState'
import { FilterPop, Popover, TICK } from '@/clavia/shared/Menus'
import { ScrollMore } from '@/clavia/shared/ScrollMore'
import { saveFromUrl } from '@/lib/saveFile'
import { mergeBatches, type BatchRead } from '@/clavia/shared/scrollBatches'
import { Tile } from '@/clavia/shared/cells'
import { CalendarHead, CalendarWeekdays, CalendarZoomGrid, dayCellClass, monthGrid, useCalendarView } from '@/components/ui/calendar'
import { MoreDots, NavIcon, SearchGlyph, SortArrow } from '@/clavia/icons'
import { FoldButton, GROUP_PICTURE_PATHS, GroupButtonIcon, SourceCell, SourceIcon, StatusCell, StatusIcon } from './marks'
import { counterpartyCell } from '@/data/repository'
import { RepositoryShareHost, openRepositoryShare } from './RepositoryShareDialog'
import { rowMenuItems } from './repositoryRowMenu'
import { REPOSITORY_ACCEPT, REPOSITORY_IMPORT, UPLOAD_BUSY, UPLOAD_OFF_WHILE_HIDDEN } from '@/data/repositoryImport'
// the default order an upload puts the list back in (r.choosing-files-shows-the-card-at-once)
import { DEFAULT_SORT } from '@/data/repository'
import { UploadCornerCard } from './UploadCornerCard'
import { RepositorySharePointPicker } from './RepositorySharePointPicker'
import { useSharePoint } from '@/clavia/chat/useSharePoint'
import { SHAREPOINT_ROW_TEXT } from '@/data/sharePoint'
import { useFitColumns } from '@/clavia/shared/ListPage'
import { isProcessing, useRepositoryUploads, useUploadsListInSight, type UploadsApi } from './uploadsContext'
import {
  columnsFor,
  documentsWord,
  FIRST_SCREEN_GROUPS,
  firstScreenGroups,
  firstScreenReady,
  GROUP_REACH_MARGIN,
  gridOf,
  groupKey,
  groupName,
  groupPicture,
  groupsLoading,
  inRange,
  keepHeldGroups,
  listBody,
  newestCount,
  nextSort,
  pickDay,
  rangeLine,
  seedsByKey,
  type GroupBatchState,
  type RangePicks,
  type RepositoryColumn,
  type SeenCount,
} from './repositoryView'
import './repository.css'
import sharepointLogo from '@/clavia/icons/brand/sharepoint.svg'
import driveLogo from '@/clavia/icons/brand/drive.svg'
import Ring, { RingNote, RingWords } from '@/clavia/shared/Ring'

/** How long the search box waits after the last keystroke before it reads, as Intake's does. */
const SEARCH_PAUSE_MS = 300

type ChipKey = 'counterparty' | 'type' | 'status' | 'endDate' | 'source'
const CHIPS: { key: ChipKey; label: string }[] = [
  { key: 'counterparty', label: 'Counterparty' },
  { key: 'type', label: 'Type' },
  { key: 'status', label: 'Status' },
  { key: 'endDate', label: 'End date' },
  { key: 'source', label: 'Source' },
]
const GROUP_LABEL: Record<RepositoryGroupBy, string> = { counterparty: 'Counterparty', type: 'Type' }
/** What a menu item not built yet says, as its tooltip. */
const NEXT = 'Not available yet.'

const Chev = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)
// a group header's chevron, as the design draws it (24 grid, stroke 2); it turns down when open
const GroupChev = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m10 7 5 5-5 5" />
  </svg>
)
const X = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
)
/**
 * A group header's picture: a building for a counterparty, layers for a type
 * (legal-repository-document.r.a-group-header-says-its-name-and-count), drawn as the design draws
 * them (LB-853, LB-927): 25px on a 24 grid, a 1.5 stroke.
 */
const GroupKindIc = ({ by }: { by: RepositoryGroupBy | '' }) =>
  groupPicture(by) === 'building' ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={GROUP_PICTURE_PATHS.building} />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={GROUP_PICTURE_PATHS.layers} />
    </svg>
  )
/** One batch's read, with the whole answer the first batch carries (counts, facets, groups). */
type ListBatchRead = BatchRead<RepositoryRow> & { answer?: RepositoryList; forbidden?: boolean; reason?: string; updatedAt?: number }

/** The last "All N" seen, kept while the page is away so coming back shows it at once (LB-850). */
let lastAll: SeenCount = { at: 0 }

/** The groups last shown, kept while a new read under the same grouping is out (LB-850). */
type HeldGroupsView = { group: RepositoryGroupBy; groups: RepositoryGroup[]; byKey: Record<string, RepositoryRow[]> }
type Batches = { asked: string; at: number; batches: Record<number, ListBatchRead> }

/**
 * The list's scroll place and the batches it had read, kept while a document's details page is
 * open and brought back on return, so the same row is on screen
 * (legal-repository-document.r.the-details-page-opens-in-place, LB-1432). Grouped, the groups and
 * their rows are kept too: grouped the rows come from the groups alone, never from `useBatches`'
 * batches, so without them the grouped list would draw nothing until its own read answers and the
 * browser would clamp the scroll place to the one viewport it then holds.
 */
type ListPlace = {
  asked: string
  scrollTop: number
  store: Batches
  /** grouped: the groups last drawn and their rows, so the grouped list draws them again from its
   * first paint and the scroller is already as tall as the place needs (LB-1432) */
  groups?: HeldGroupsView
}
let lastPlace: ListPlace | null = null

/**
 * Batches read as you scroll, kept against what was asked: a new filter, search or sort starts
 * again at the first batch in the same render (IntakeListScreen's own pattern). `seed` is the
 * store the list had when it was last here, drawn at once while its batches are read again
 * (LB-1432).
 */
function useBatches(asked: string, seed?: Batches | null) {
  const [store, setStore] = useState<Batches>(() => (seed && seed.asked === asked ? seed : { asked, at: 0, batches: {} }))
  const now = store.asked === asked ? store : { asked, at: 0, batches: {} }
  const fresh = useCallback((s: Batches): Batches => (s.asked === asked ? s : { asked, at: 0, batches: {} }), [asked])
  const loadMore = useCallback(() => setStore((s) => ({ ...fresh(s), at: fresh(s).at + 1 })), [fresh])
  const onBatch = useCallback(
    (at: number, read: ListBatchRead) => setStore((s) => ({ ...fresh(s), batches: { ...fresh(s).batches, [at]: read } })),
    [fresh],
  )
  const list = useMemo(
    () => mergeBatches(Array.from({ length: now.at + 1 }, (_, i) => now.batches[i]), (r) => r.id),
    [now.batches, now.at],
  )
  return { at: now.at, first: now.batches[0], list, loadMore, onBatch, store }
}

/** One batch of the list, read and handed up; it draws nothing. */
function ListBatch({
  at,
  state,
  today,
  group,
  firstGroups,
  groupLimit,
  onRead,
}: {
  at: number
  state: RepositoryUrlState
  today: string
  group?: string
  /** the grouped page-level read only (LB-921): see `listParams` */
  firstGroups?: number
  groupLimit?: number
  onRead: (at: number, read: ListBatchRead) => void
}) {
  const params = useMemo(
    () => listParams(state, today, { offset: at * REPOSITORY_PAGE_SIZE, group, firstGroups, groupLimit }),
    [state, today, at, group, firstGroups, groupLimit],
  )
  const read = useRepositoryList(params)
  useEffect(
    () =>
      onRead(at, {
        rows: read.data?.rows,
        loading: read.loading,
        error: read.error ? new Error(read.error) : undefined,
        hasMore: read.data?.hasMore,
        total: read.data?.total,
        refetch: read.refetch,
        answer: read.data,
        forbidden: read.forbidden,
        reason: read.error,
        updatedAt: read.updatedAt,
      }),
    [at, read, onRead],
  )
  return null
}

export default function RepositoryListScreen() {
  if (!REPOSITORY_LIST) return <NotConnected />
  return <ConnectedList />
}

/** The data source does not exist yet: a calm word, and no request at all. */
function NotConnected() {
  return (
    <div className="pb mx is-list rp">
      <Head />
      <div className="pb-card rp-card">
        <EmptyState
          size="page"
          icon="doc"
          title="The Repository isn't connected yet."
          line="Signed documents will show here once it is."
          className="mx-alt"
        />
      </div>
    </div>
  )
}

/**
 * The title, and Upload: the page's only primary button, opening the Upload menu
 * (screen.repository-list.upload, screen.repository-upload-menu). Off while the uploader starts,
 * when there is no Import to call, and while an upload is processing
 * (legal-repository-import.add-from-device.r.a-second-upload-while-one-runs).
 */
function Head({
  uploads,
  uploadRef,
  headingRef,
  onChosen,
}: {
  uploads?: UploadsApi | null
  uploadRef?: React.RefObject<HTMLButtonElement | null>
  /** the page heading: focus lands here after the card's × (dec.2026-11-19.focus-after-the-card-hides) */
  headingRef?: React.RefObject<HTMLHeadingElement | null>
  /** an upload started: the list goes back to its default order (r.choosing-files-shows-the-card-at-once) */
  onChosen?: () => void
}) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [spOpen, setSpOpen] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const busy = isProcessing(uploads?.card)
  const ready = !!uploads?.ready && !busy
  // the card hidden with its × while the batch runs: Upload stays off, but as aria-disabled, so
  // its tooltip shows and the keyboard reaches it; it opens no menu and gives no way back to the
  // card (dec.2026-11-19.upload-off-while-the-card-is-hidden)
  const offHidden = busy && !!uploads?.card?.hidden
  // the organization's SharePoint connection, exactly as the chat composer's "+" menu reads it
  // (useSharePoint.ts; legal-repository-import.r.files-come-through-the-one-company-connection,
  // dec.2026-11-16.connector-levels); read only while the Upload menu is open
  const sp = useSharePoint(!!anchor)
  const items: MenuEntry[] = [
    // the computer's own file chooser, straight away (screen.repository-upload-menu.upload-files)
    { label: 'Upload Files', icon: 'upload', run: () => input.current?.click() },
  ]
  // "Add from": SharePoint, on the organization's connection: the picker, greyed unavailable, or,
  // with no organization connection, Settings › Connectors on the SharePoint row (never a connect
  // page). Google Drive is not built in this slice (LB-730). Under the "Add from" head the row
  // reads just "SharePoint" whether it picks or opens Settings (Sujal, 16 Nov), and already while
  // the connection is read, so the label never jumps (LB-923); a greyed unavailable row keeps the
  // chat's words, so the reason shows.
  const drives = [
    {
      label: sp.row === 'add' || sp.row === 'connect' || sp.row === 'loading' ? 'SharePoint' : SHAREPOINT_ROW_TEXT[sp.row],
      img: sharepointLogo,
      disabled: sp.row === 'loading' || sp.row === 'unavailable' || sp.row === 'misconfigured',
      why: sp.row === 'unavailable' || sp.row === 'misconfigured' ? SHAREPOINT_ROW_TEXT[sp.row] : undefined,
      run: () => {
        if (sp.row === 'connect') sp.connect()
        else if (sp.row === 'add') setSpOpen(true)
      },
    },
    uploads?.sources.googleDrive.connected && { label: 'Google Drive', img: driveLogo, disabled: true, why: NEXT, run: () => {} },
  ].filter((d): d is { label: string; img: string; disabled: boolean; why: string | undefined; run: () => void } => !!d)
  if (drives.length) {
    // the prototype's "Add from" label in place of a plain rule (proto:src/repository.js "Add from")
    items.push({ head: 'Add from' })
    for (const d of drives) items.push(d)
  }
  return (
    <header className="lib-head pb-head">
      <h1 ref={headingRef} className="view-title" tabIndex={-1}>Repository</h1>
      <div className="mx-head-ctas">
        <button
          ref={uploadRef}
          className={`btn btn--primary pb-new rp-upload${offHidden ? ' is-off' : ''}`}
          type="button"
          disabled={!ready && !offHidden}
          aria-disabled={offHidden || undefined}
          title={
            ready
              ? undefined
              : offHidden
                ? UPLOAD_OFF_WHILE_HIDDEN
                : busy
                  ? UPLOAD_BUSY
                  : REPOSITORY_IMPORT
                    ? 'Upload is starting…'
                    : 'Upload is not available yet.'
          }
          aria-haspopup="menu"
          aria-expanded={!!anchor}
          onClick={(e) => {
            if (offHidden) return
            const el = e.currentTarget
            setAnchor((a) => (a ? null : el))
          }}
        >
          {/* the prototype's "+ Upload" (proto:src/repository.js mxCta('Upload'), the i-plus glyph), as the other list pages' New button */}
          <NavIcon name="plus" className="ico ico-14" />
          Upload
        </button>
        {/* one file or many, PDF, DOC or DOCX, with no limit on the number or the size */}
        <input
          ref={input}
          type="file"
          multiple
          accept={REPOSITORY_ACCEPT}
          hidden
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            const picked = [...(e.currentTarget.files ?? [])]
            // the same files may be chosen again later
            e.currentTarget.value = ''
            if (picked.length && uploads?.choose(picked)) onChosen?.()
          }}
        />
        {anchor && <PopMenu anchor={anchor} items={items} onClose={() => setAnchor(null)} />}
        {spOpen && sp.baseUrl && (
          <RepositorySharePointPicker
            baseUrl={sp.baseUrl}
            getAccessToken={sp.refetchToken}
            onPicked={(files, skipped, failed) => {
              setSpOpen(false)
              if (uploads?.importFrom('sharepoint', files, skipped, failed)) onChosen?.()
            }}
            onClose={() => setSpOpen(false)}
          />
        )}
      </div>
    </header>
  )
}

function ConnectedList() {
  const navigate = useNavigate()
  const uploads = useRepositoryUploads()
  // while this list is on screen its card is in sight, unless hidden: an end here raises no notice
  useUploadsListInSight()
  const uploadRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const location = useLocation()
  // "Today" is the person's own date, taken when the list is opened
  // (legal-repository-document.r.today-is-the-persons-own-date, end-date-windows-count-from-today)
  const [today] = useState(todayIso)
  const [params, setParams] = useSearchParams()
  const state = useMemo(() => readRepositoryUrl(params), [params])
  const { filters, q: query, sort, group } = state
  // A patch, or a function of the address AS IT IS NOW, so two changes in one tick never drop one
  const setList = useCallback(
    (patch: Partial<RepositoryUrlState> | ((now: RepositoryUrlState) => Partial<RepositoryUrlState>), replace = false) =>
      setParams(
        (p) => {
          const now = readRepositoryUrl(p)
          return writeRepositoryUrl(p, { ...now, ...(typeof patch === 'function' ? patch(now) : patch) })
        },
        { replace },
      ),
    [setParams],
  )
  const setFilters = (change: (f: RepositoryFilters) => RepositoryFilters) => setList((now) => ({ filters: change(now.filters) }))
  // "All N" and Clear filters empty the five chips and keep the search, grouping and sort
  // (legal-repository-document.r.all-n-clears-filters-only)
  const clearFilters = () => setList({ filters: NO_FILTERS })

  // What is typed, and what has been sent: the read waits for a pause in typing (as Intake's).
  // The address keeps the search trimmed, so `sent` holds the trimmed text too: a space typed
  // after a pause stays in the box (LB-904).
  const [typed, setTyped] = useState(query)
  const sent = useRef(query)
  if (query !== sent.current) {
    sent.current = query
    if (typed.trim() !== query.trim()) setTyped(query)
  }
  useEffect(() => {
    const t = setTimeout(() => {
      const q = typed.trim()
      if (q === sent.current) return
      sent.current = q
      setList({ q }, true)
    }, SEARCH_PAUSE_MS)
    return () => clearTimeout(t)
  }, [typed, setList])

  const [pop, setPop] = useState<{ key: ChipKey | 'group'; anchor: HTMLElement } | null>(null)
  const closePop = useCallback(() => setPop(null), [])
  const openPop = (key: ChipKey | 'group') => (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation()
    const el = e.currentTarget
    // a second click on its chip closes it; another chip opens in its place
    setPop((p) => (p?.key === key ? null : { key, anchor: el }))
  }

  // ── the reads ──
  const asked = JSON.stringify([state, today])
  // The place the list was left in: what it had read and how far it was scrolled when a row
  // opened a document, brought back on return (LB-1432). Read once, at mount, so a filter,
  // search, grouping or sort changed while away is never given the old place.
  // It is given back ONLY to a return FROM a document: the details page's three ways back —
  // ← Repository, ×, Escape — carry the marker (`KEEP_PLACE`, RepositoryDocumentPage). The
  // browser's own Back pops the document entry and lands on the list's own entry, which carries no
  // marker, so that is an arrival here any other way too, and so is the rail, a link or a typed
  // address: the place is dropped there
  // and then, so a later visit opens at its top and reads its first batch again
  // (prd-work/slices/slice.legal-repository-details-layout/chg.md "leaving the list any other way
  // drops the place", LB-1432). Read once, at mount: the place is decided then.
  const returning = useRef((location.state as { keepPlace?: boolean } | null)?.keepPlace === true)
  const place = useRef<ListPlace | null>(returning.current && lastPlace && lastPlace.asked === asked ? lastPlace : null)
  // an arrival that is not a return drops whatever was parked, so nothing survives that leave
  useEffect(() => {
    if (!returning.current) lastPlace = null
  }, [])
  const { at, first, list, loadMore, onBatch, store } = useBatches(asked, place.current?.store)
  // The scroller is `.view`, the same scroll container ScrollMore watches (ScrollMore.tsx's
  // `scrollerOf`), never the window. The place is put back ONCE the list has drawn rows again:
  // grouped, that is a commit (or more) after mount, because the grouped rows come from the
  // groups' own first batches, so a restore at mount would land on a one-viewport scroller and the
  // browser would clamp the offset (LB-1432). It is then dropped, so a later render never pulls
  // the person back.
  const rootRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const sc = rootRef.current?.closest('.view') as HTMLElement | null
    const p = place.current
    if (!sc || !p) return
    const table = sc.querySelector('.pb-table:not([hidden])')
    if (!table || !table.querySelector('.pb-row')) return
    sc.scrollTop = p.scrollTop
    place.current = null
    lastPlace = null
  })
  // what the list is left in, written as a row opens its document (LB-1432); the scroller is
  // still mounted inside the click handler, so its own offset is read live, and the place is
  // dropped again the moment the list takes it back
  const leavePlace = () => {
    const sc = rootRef.current?.closest('.view') as HTMLElement | null
    lastPlace = { asked, scrollTop: sc ? sc.scrollTop : 0, store, groups: heldGroups.current ?? undefined }
  }
  // A new sort, filter or search keeps what is on screen until its first batch answers, drawn
  // faded and taking no clicks (as Intake's does): the table blanking on every click read as lost.
  const held = useRef<{ rows: RepositoryRow[]; answer?: RepositoryList }>({ rows: [] })
  if (!list.loading && !list.failed && first?.answer) held.current = { rows: list.rows, answer: first.answer }
  const stale = list.loading && !!held.current.answer
  const rows = stale ? held.current.rows : list.rows
  const answer = first?.answer ?? (stale ? held.current.answer : undefined)

  // held back from the list at once on a successful delete, before the next read drops them for
  // good (legal-repository-document.delete.r.the-row-goes-and-undo-shows). `rows` still carries
  // them until a refetch, so the empty state and the "All N" count must look past `removedIds`
  // too, or they only catch up after a reload (LB-875). Computed once here, and reused below for
  // the ungrouped row list itself, rather than filtering `rows` a second time.
  const [removedIds, setRemovedIds] = useState<Set<string>>(new Set())
  // one pass over `rows`, not two: the rows kept for the ungrouped list below, and how many of
  // the deletes removedIds holds were actually among them (so the "All N" chip, which counts
  // every deleted row whether or not it is in this view, only subtracts the ones that are)
  const { visibleRows, removedInView } = useMemo(() => {
    const kept: RepositoryRow[] = []
    let removed = 0
    for (const r of rows) {
      if (removedIds.has(r.id)) removed++
      else kept.push(r)
    }
    return { visibleRows: kept, removedInView: removed }
  }, [rows, removedIds])
  const visibleRowCount = visibleRows.length

  const filtersOn = activeFilterCount(filters) > 0
  // Grouped, the groups come from THIS read alone — never from `held`, which may still carry
  // an older (possibly ungrouped, or grouped a different way) answer while this one is in
  // flight: reading its groups would flash "No documents yet." for a beat (item 1).
  const groups = group ? (first?.answer?.groups ?? []) : []
  // The page-level grouped read's own `groupRows` (LB-921), by `groupKey`: a seeded group's
  // first batch, so GroupRows below makes no call of its own for it. From THIS read alone, the
  // same reason `groups` above is — an older answer's seeds would be for the wrong grouping.
  const groupRowsSeed = useMemo(() => seedsByKey(first?.answer?.groupRows), [first?.answer])

  // ── groups: one level, each open or closed, all open to start ──
  const [closed, setClosed] = useState<Record<string, true>>({})
  const anyShut = groups.some((g) => closed[groupKey(g)])
  const toggleGroup = (g: RepositoryGroup, to?: boolean) =>
    setClosed((c) => {
      const k = groupKey(g)
      const open = to ?? !!c[k]
      const next = { ...c }
      if (open) delete next[k]
      else next[k] = true
      return next
    })

  // ── first show, grouped: the first N open groups' first batch starts right away (not only
  // once in reach), and the page keeps its own loading state until groups AND all of those
  // first batches are back, so the grouped list appears at once (feature-repository-list
  // item 1, PR 646 follow-up). Kept against `asked`, the same key the page's own batches use,
  // so a new filter, search, sort or grouping starts the coordinator over too.
  const groupKeys = groups.map(groupKey).join('\u0000')
  const firstKeys = useMemo(() => firstScreenGroups(groupKeys ? groupKeys.split('\u0000') : [], closed), [groupKeys, closed])
  const [firstBatchFor, setFirstBatchFor] = useState<{ asked: string; byKey: Record<string, GroupBatchState> }>({ asked, byKey: {} })
  const firstBatch = firstBatchFor.asked === asked ? firstBatchFor.byKey : {}
  const onFirstBatch = useCallback(
    (key: string, s: GroupBatchState) =>
      setFirstBatchFor((prev) => {
        const byKey = prev.asked === asked ? prev.byKey : {}
        if (byKey[key] === s) return prev.asked === asked ? prev : { asked, byKey }
        return { asked, byKey: { ...byKey, [key]: s } }
      }),
    [asked],
  )

  // ── grouped, a new filter, search, sort OR grouping keeps the groups last shown, faded, until
  // its own groups and first batches are back (as the plain list does above, and Intake's list
  // does), so the table never blanks to a spinner on every click, including a switch from one
  // grouping to another (LB-850, LB-881).
  const groupRows = useRef<{ asked: string; byKey: Record<string, RepositoryRow[]> }>({ asked, byKey: {} })
  if (groupRows.current.asked !== asked) groupRows.current = { asked, byKey: {} }
  const onGroupRows = useCallback((key: string, got: RepositoryRow[]) => {
    groupRows.current.byKey[key] = got
  }, [])
  const waiting = groupsLoading(group, !!first?.answer, list.loading, firstScreenReady(firstKeys, firstBatch))
  // The groups last shown: seeded from the place when a document is opened from a grouped list, so
  // the grouped list draws them (and their rows) from its first paint instead of a one-viewport
  // spinner — which is what clamped the scroll offset the place holds (LB-1432).
  const heldGroups = useRef<HeldGroupsView | null>(place.current?.groups ?? null)
  if (group && !waiting && !list.failed && !first?.forbidden) {
    // an empty answer is not held: its "nothing matches" would stand in for the next read's
    heldGroups.current = groups.length ? { group, groups, byKey: groupRows.current.byKey } : null
  }
  const heldGroup = heldGroups.current?.group ?? ''
  const keepGroups = keepHeldGroups({
    group,
    heldGroup,
    waiting,
    failed: list.failed,
    forbidden: !!first?.forbidden,
  })
  const heldView = keepGroups ? heldGroups.current : null

  // ── "All N": the newest answer's, steady while a read is out and when the page is opened again (LB-850) ──
  const seenAll = useRef<SeenCount>(lastAll)
  seenAll.current = newestCount(seenAll.current, first?.answer?.all, first?.updatedAt)
  useEffect(() => {
    lastAll = seenAll.current
  })
  const allN = seenAll.current.n
  // the chip shows the newest answer's N minus whatever this view has deleted since, so it
  // drops straight away instead of only after the next reload reads a smaller N (LB-875)
  const displayAllN = allN === undefined ? allN : Math.max(0, allN - removedInView)

  // Grouped, with no groups held yet (the very first switch into grouping, from no grouping at
  // all): the plain rows above (`stale`/`rows`) fall in for the groups, faded, the same way sort
  // and filter already keep them, rather than this list's own spinner (LB-881). Folded into the
  // one `loading`/`shown` pair below rather than a separate line, so this adds no new read of
  // `heldView` for oxlint's react(refs) rule to count beyond what was already here.
  const body = listBody({
    available: true,
    forbidden: !!first?.forbidden,
    error: list.failed && !first?.forbidden,
    // grouped: the group switch fallback keeps the plain rows faded until the new grouping
    // answers (LB-881) — `!stale` added to `loading` and the `stale ? rows.length : 0` fallback
    // added to `shown` below. ungrouped: every row read so far deleted, but the server says more
    // match, is not an empty result; the table stays (empty) so its scroll foot reads the next
    // batch, rather than "Nothing matches" standing over documents that were never read yet
    // (LB-875)
    loading: group ? waiting && !heldView && !stale : list.loading && !stale,
    shown: group ? (heldView ? heldView.groups.length : groups.length || (stale ? rows.length : 0)) : visibleRowCount || (list.hasMore ? 1 : 0),
    all: displayAllN ?? 0,
    filtersOn,
    query,
  })
  const cols = columnsFor(group)

  const from = location.search
  const openRow = (r: RepositoryRow) => {
    // what the list is left in: the batches it read and how far it was scrolled, brought back on a
    // return here (legal-repository-document.r.the-details-page-opens-in-place, LB-1432). Only the
    // details page's three ways back (← Repository, ×, Escape) carry the marker (`KEEP_PLACE`);
    // the browser's own Back, the rail, a link and a typed address all drop the place.
    leavePlace()
    navigate(`/repository/${encodeURIComponent(r.id)}`, { state: { from } })
  }

  // ── Download and Delete (feat.repository-download-and-delete) ──
  const { run: runDownload } = useRepositoryDownload()
  const { run: runDelete } = useRepositoryDelete()
  // (the hold/undo window is the server's own: legal-repository-document.delete.r.when-the-delete-is-made)
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null)
  // the group values whose .zip is being built right now
  const zipsInFlight = useRef<Set<string>>(new Set())

  const downloadOne = async (r: RepositoryRow) => {
    const res = await runDownload({ op: 'one', documentId: r.id, today })
    if (!res.ok) {
      toast.error(res.error)
      if (res.deleted) setRemovedIds((s) => new Set(s).add(r.id))
      return
    }
    toast(res.message || `Downloading ${res.fileName}`)
    await saveFromUrl(res.url, res.fileName)
  }

  const downloadGroup = async (g: RepositoryGroup) => {
    // While this group's .zip is in flight, a second Download ZIP on the same group starts nothing;
    // other groups and the list stay usable (legal-repository-document.download-group.r.the-zip-reads-the-whole-group).
    if (zipsInFlight.current.has(g.value)) return
    zipsInFlight.current.add(g.value)
    try {
      // A group's .zip is built on the server and can take real time; say so at once, the same
      // way a single document's download does, instead of showing nothing until it is ready
      // (legal-repository-document.download-group, LB-883).
      const said = toast(`Downloading ${groupName(group, g)}.zip`)
      const res = await runDownload({ op: 'group', groupBy: group, group: g.value, filters, search: query, today })
      if (!res.ok) {
        toast.dismiss(said)
        toast.error(res.error)
        return
      }
      // the same message, now with how many documents the .zip holds: "Downloading N documents from
      // <group> as one .zip file" (legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, LB-1398)
      toast(res.message || `Downloading ${res.count} ${res.count === 1 ? 'document' : 'documents'} from ${groupName(group, g)} as one .zip file`, {
        id: said,
      })
      await saveFromUrl(res.url, res.fileName)
    } finally {
      zipsInFlight.current.delete(g.value)
    }
  }

  // Delete asks first (legal-repository-document.delete.r.asks-first); the dialog itself runs it
  const requestDelete = (r: RepositoryRow) => setDeleteTarget({ id: r.id, name: r.name })

  const doDelete = async (target: { id: string; name: string }) => {
    const res = await runDelete({ documentId: target.id, op: 'hold', holdSeconds: 10, today })
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    // the row leaves the list at once (legal-repository-document.delete.r.the-row-goes-and-undo-shows)
    setRemovedIds((s) => new Set(s).add(target.id))
    const holdId = res.holdId
    toast(res.message || `${target.name} deleted.`, {
      duration: 10_000,
      action: {
        label: 'Undo',
        onClick: () =>
          void runDelete({ documentId: target.id, op: 'undo', holdId, today }).then((undone) => {
            if (undone.ok) {
              setRemovedIds((s) => {
                const next = new Set(s)
                next.delete(target.id)
                return next
              })
            } else {
              toast.error(undone.error)
            }
          }),
      },
    })
  }

  // ── the toolbar ──
  const facets = answer?.facets
  const nameOf = (key: ChipKey, v: string): string => {
    if (key === 'counterparty' && isNoCounterparty(v)) return NO_COUNTERPARTY
    const f = facets?.[key].find((x) => x.value === v)
    if (f?.label) return f.label
    if (key === 'type') return (TYPE_LABEL as Record<string, string>)[v] ?? v
    if (key === 'status') return (STATUS_LABEL as Record<string, string>)[v] ?? v
    if (key === 'source') return (SOURCE_LABEL as Record<string, string>)[v] ?? v
    return v
  }
  const chipValues = (key: ChipKey): string[] =>
    key === 'endDate' ? endDateValues(filters.endDate) : filters[key].map((v) => nameOf(key, v))

  const toolbar = (
    <div className="pb-bar-list has-drops rp-bar">
      <div className="mx-drops">
        <button className="mx-dd is-view rp-all" type="button" onClick={clearFilters}>
          All
          {/* never a hard 0 while reading: the last N stays, faint, until the answer (LB-850).
              Before any answer has ever come back (the very first load), there is no N to
              hold yet, so no number shows at all — "0" would read as a real, counted answer
              (LB-880). */}
          <span className={`mx-dd-n${allN !== undefined && first?.answer ? '' : ' is-reading'}`} aria-busy={!first?.answer}>
            {/* before the first answer, the ring in the number's place (LB-571) */}
            {displayAllN === undefined ? <Ring label="Counting…" /> : displayAllN}
          </span>
        </button>
        <span className="mx-drops-sep" />
        {CHIPS.map((c) => {
          const values = chipValues(c.key)
          return (
            <button
              key={c.key}
              className={`mx-dd${values.length ? ' is-on' : ''}`}
              type="button"
              aria-haspopup="true"
              aria-expanded={pop?.key === c.key}
              onClick={openPop(c.key)}
            >
              {chipLabel(c.label, values)}
              <span className="mx-dd-c">
                <Chev />
              </span>
            </button>
          )
        })}
        {filtersOn && (
          <button className="mx-dd rp-clear" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>
      <div className="rp-bar-r">
        <button
          className={`mx-dd rp-group${group ? ' is-on' : ''}`}
          type="button"
          aria-haspopup="menu"
          aria-expanded={pop?.key === 'group'}
          onClick={openPop('group')}
        >
          <span className="rp-group-ic">
            <GroupButtonIcon />
          </span>
          {group ? `Group: ${GROUP_LABEL[group]}` : 'Group'}
          <span className="mx-dd-c">
            <Chev />
          </span>
        </button>
        {group && (
          <FoldButton
            anyShut={anyShut}
            onClick={() => setClosed(anyShut ? {} : Object.fromEntries(groups.map((g) => [groupKey(g), true as const])))}
          />
        )}
        <div className="pb-find pb-list-find">
          <button className="pb-find-btn" type="button" aria-hidden="true" tabIndex={-1}>
            <SearchGlyph />
          </button>
          <input
            type="search"
            placeholder="Search documents"
            aria-label="Search documents"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => {
              // Escape clears the search (legal-repository-document.r.search-matches-name-counterparty-and-type)
              if (e.key === 'Escape' && typed) {
                e.stopPropagation()
                setTyped('')
                sent.current = ''
                setList({ q: '' }, true)
              }
            }}
          />
        </div>
      </div>
    </div>
  )

  // ── the chip menus ──
  const menu = (() => {
    if (!pop) return null
    if (pop.key === 'group')
      return (
        <Popover anchor={pop.anchor} onClose={closePop} className="mx-fpop is-one rp-gpop" label="Group" alignRight>
          <div className="mx-fpop-secs" role="menu" aria-label="Group">
            <div className="mx-fpop-sec">
              {(['counterparty', 'type'] as const).map((k) => {
                const on = group === k
                return (
                  // a plain list: the current choice is marked and carries its × (legal-repository-document.r.the-group-button-shows-it-is-on)
                  <div key={k} className={`rp-gopt${on ? ' is-on' : ''}`}>
                    <button
                      className={`mx-fpop-opt${on ? ' is-on' : ''}`}
                      type="button"
                      role="menuitemradio"
                      aria-checked={on}
                      onClick={() => {
                        closePop()
                        if (!on) {
                          setClosed({})
                          setList({ group: k })
                        }
                      }}
                    >
                      <span className="mx-fpop-t">{GROUP_LABEL[k]}</span>
                    </button>
                    {on && (
                      <button
                        className="rp-gx"
                        type="button"
                        aria-label="Remove grouping"
                        title="Remove grouping"
                        onClick={() => {
                          closePop()
                          setList({ group: '' })
                        }}
                      >
                        <X />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </Popover>
      )
    if (pop.key === 'endDate')
      return (
        <EndDateMenu
          anchor={pop.anchor}
          onClose={closePop}
          value={filters.endDate}
          facets={facets?.endDate ?? []}
          today={today}
          loading={!answer}
          onChange={(endDate) => setFilters((f) => ({ ...f, endDate }))}
        />
      )
    const key = pop.key
    const chip = CHIPS.find((c) => c.key === key)!
    const on = filters[key]
    // only the values some document has, with their counts (legal-repository-document.r.a-chip-offers-only-values-in-use);
    // a ticked value no document has now stays, so it can be unticked
    const offered: RepositoryFacet[] = [
      ...(facets?.[key] ?? []),
      ...on.filter((v) => !facets?.[key].some((f) => f.value === v)).map((v) => ({ value: v, label: nameOf(key, v), count: 0 })),
    ]
    const markOf = (v: string): ReactNode =>
      key === 'status' ? (
        <StatusIcon status={v} />
      ) : key === 'source' ? (
        <span className="mx-fpop-av rp-fpop-src">
          <SourceIcon source={v} />
        </span>
      ) : undefined
    return (
      <FilterPop
        anchor={pop.anchor}
        onClose={closePop}
        label={chip.label}
        loading={!answer ? 'Loading…' : undefined}
        note={offered.length ? undefined : 'No values yet'}
        options={offered.map((f) => ({
          key: f.value,
          label: f.label || nameOf(key, f.value),
          on: on.includes(f.value),
          mark: markOf(f.value),
          n: <span className="mx-fpop-n">{f.count}</span>,
        }))}
        onToggle={(v) => setFilters((f) => ({ ...f, [key]: f[key].includes(v) ? f[key].filter((x) => x !== v) : [...f[key], v] }))}
      />
    )
  })()

  // ── the table ──
  const head = (
    <div className="pb-tr pb-thead" role="row">
      {cols.map((c) => {
        const on = sort.field === c.sort
        return (
          <button
            key={c.key}
            className={`pb-th rp-c-${c.key}${on ? ' is-on' : ''}`}
            type="button"
            role="columnheader"
            aria-sort={on ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
            onClick={() => setList({ sort: nextSort(sort, c.sort) })}
          >
            {c.label}
            <span className="pb-th-ar" data-dir={on ? (sort.dir === 'asc' ? 1 : -1) : 0}>
              <SortArrow />
            </span>
          </button>
        )
      })}
      <span className="pb-th pb-th-act" role="columnheader" aria-label="Actions" />
    </div>
  )

  const shownBody = (() => {
    switch (body) {
      case 'forbidden':
        return <EmptyState size="page" icon="lock" title="The Repository is not available" line="It is open to the legal team only." className="mx-alt" />
      case 'error':
        // LB-882: "The Repository could not be loaded" / "The Repository could not be read."
        // (the second line was `first?.reason`, which is only ever this same generic refusal
        // text — parseListAnswer's own fallback, not a real reason from the server) said nothing
        // useful. Now a plain line says what to do about it; Retry is unchanged.
        return (
          <EmptyState
            size="page"
            tone="error"
            title="Couldn't load the Repository"
            line="Check your connection and try again. If it keeps happening, contact your admin."
            actions={[{ label: 'Retry', onClick: list.retry }]}
            className="mx-alt"
          />
        )
      case 'loading':
        return (
          <div className="pb-loading">
            <RingWords size="md" label="Loading documents…" />
          </div>
        )
      case 'none-yet':
        return <EmptyState size="page" icon="doc" title="No documents yet." className="mx-alt" />
      case 'no-match-filters':
        return (
          <EmptyState
            size="page"
            icon="search"
            title="No documents match these filters"
            line="Take a filter off, or clear them all to see every document in this view."
            actions={[{ label: 'Clear filters', onClick: clearFilters }]}
            className="mx-alt"
          />
        )
      case 'no-match-search':
        return (
          <EmptyState
            size="page"
            icon="search"
            title={`Nothing matches “${query.trim()}”`}
            line="Try another word, or clear the search."
            actions={filtersOn ? [{ label: 'Clear filters', onClick: clearFilters }] : undefined}
            className="mx-alt"
          />
        )
      default:
        return null
    }
  })()

  // the table shows while it has rows to draw. A file still being checked is no row: it shows
  // only once it is added (LB-906, legal-repository-import.r.nothing-shows-in-the-list-while-in-process)
  const showTable = body === 'rows'
  // each column as wide as its widest content and the space left shared out evenly, as the
  // prototype's pbFitWatch does over RP_COLS (proto:src/repository.js); `--pb-cols` stays the
  // start. Measured once, when the table first shows, and kept while sorting and while more rows
  // load, as Intake's server-sorted list keeps them (ListPage). A longer value than the first rows
  // held is cut with "…". Refit only when the set of columns changes: grouping by Counterparty or
  // Type hides that column. A sort keeps the old rows on screen (`stale`, `heldView`), so
  // `showTable` stays true through it; `list.rows`, empty until the new first batch answers, made
  // every sort refit to its new rows and the columns moved on each header click (LB-932).
  const tableRef = useRef<HTMLDivElement>(null)
  useFitColumns(tableRef, [showTable, cols.map((c) => c.key).join(), group])
  // the groups last shown, held while a sort, filter or search is out, draw in the columns the
  // table was fitted to. Not after a switch to another grouping: the table's tracks are for the
  // columns it had, so the held groups keep the plain `--pb-cols` start until it is refitted.
  const heldRef = useRef<HTMLDivElement>(null)
  const heldFits = keepGroups && heldGroup === group
  useLayoutEffect(() => {
    const from = tableRef.current
    const to = heldRef.current
    if (!from || !to) return
    for (const v of ['--pb-fit', '--pb-gap']) to.style.setProperty(v, heldFits ? from.style.getPropertyValue(v) : '')
    for (const c of ['is-fit', 'is-wide']) to.classList.toggle(c, heldFits && from.classList.contains(c))
  }, [keepGroups, heldFits])

  return (
    <div ref={rootRef} className="pb mx is-list rp">
      <Head uploads={uploads} uploadRef={uploadRef} headingRef={headingRef} onChosen={() => setList({ sort: DEFAULT_SORT })} />
      {/* the upload, floating in the bottom-right corner, moving nothing on the list; its × sends
          focus to the page heading, since Upload is off while the batch runs */}
      {uploads && <UploadCornerCard api={uploads} onGone={() => uploadRef.current?.focus()} onHidden={() => headingRef.current?.focus()} />}
      <div className={`pb-card has-filters rp-card${stale || heldView ? ' is-stale' : ''}`}>
        {toolbar}
        <div
          ref={tableRef}
          className="pb-table rp-table"
          role="table"
          aria-label="Repository"
          hidden={!showTable || !!heldView}
          style={{ '--pb-cols': gridOf(cols) } as CSSProperties}
        >
          {head}
          <div className="pb-tbody" role="rowgroup">
            {/* Grouped, the first-screen groups must mount and start reading as soon as the
                groups themselves answer — even while `body` still says "loading" because those
                groups' own first batches are not back yet — so the page's loading state can
                actually clear once they are (see firstScreenReady). Hidden, not unmounted,
                while the table itself stays hidden (`showTable`). Switching into grouping with
                nothing grouped held yet also opens this gate early, so the plain rows already on
                screen fall through to the row branch below instead of nothing at all (LB-881). */}
            {(group ? !!first?.answer || stale : body === 'rows') &&
              (group && groups.length
                ? groups.map((g) => {
                    const k = groupKey(g)
                    const open = !closed[k]
                    return (
                      <GroupSection
                        key={k}
                        g={g}
                        open={open}
                        eager={firstKeys.includes(k)}
                        seed={groupRowsSeed[k]}
                        onFirstBatch={onFirstBatch}
                        onRows={onGroupRows}
                        onToggle={(to) => toggleGroup(g, to)}
                        state={state}
                        today={today}
                        cols={cols}
                        onOpen={openRow}
                        onDownload={downloadOne}
                        onDownloadGroup={downloadGroup}
                        onDeleteRequest={requestDelete}
                        removedIds={removedIds}
                      />
                    )
                  })
                : visibleRows.map((r) => (
                    <RowLine key={r.id} r={r} cols={cols} onOpen={openRow} onDownload={downloadOne} onDeleteRequest={requestDelete} />
                  )))}
          </div>
        </div>
        {/* the groups last shown, while this grouping's new read is out (LB-850) */}
        {heldView && (
          <div ref={heldRef} className="pb-table rp-table" role="table" aria-label="Repository" aria-busy="true" style={{ '--pb-cols': gridOf(cols) } as CSSProperties}>
            {head}
            <div className="pb-tbody" role="rowgroup">
              <HeldGroups held={heldView} closed={closed} cols={cols} removedIds={removedIds} />
            </div>
          </div>
        )}
        {shownBody}
        {/* ONE BATCH AHEAD, as Intake reads: the batch after the last one shown is asked for
            only once the last batch says there is one. Grouped, this is the one page-level read
            (groups, counts, facets) — LB-921 also asks it for the first groups' own rows
            (`firstGroups`/`groupLimit`), so a server that answers them seeds GroupRows below and
            needs no further call for those groups' first page. */}
        {Array.from({ length: group ? 1 : at + (list.hasMore ? 2 : 1) }, (_, i) => (
          <ListBatch
            key={`${asked}:${i}`}
            at={i}
            state={state}
            today={today}
            onRead={onBatch}
            firstGroups={group ? FIRST_SCREEN_GROUPS : undefined}
            groupLimit={group ? REPOSITORY_PAGE_SIZE : undefined}
          />
        ))}
        {!group && body === 'rows' && (
          <ScrollMore hasMore={list.hasMore} loadingMore={list.loadingMore} failed={list.moreFailed} onMore={loadMore} onRetry={list.retry} count={visibleRowCount} />
        )}
      </div>
      {menu}
      {/* Share, from a row's ⋯ (screen.repository-share-dialog) */}
      <RepositoryShareHost />
      {/* Delete asks first, naming the document (legal-repository-document.delete.r.asks-first,
          screen.repository-delete-dialog.delete) */}
      {deleteTarget && (
        <ClaviaConfirm
          title={`Delete “${deleteTarget.name || 'this document'}”?`}
          lead="It is removed from the repository for everyone."
          action="Delete"
          tone="danger"
          onConfirm={() => void doDelete(deleteTarget)}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}

// ─── Rows ────────────────────────────────────────────────────────────────────────

/** Text cut to fit with "…", shown in full on hover (legal-repository-document.r.cut-text-shows-in-full-on-hover). */
const Cut = ({ text, title }: { text: string; title?: string }) =>
  text ? (
    <span className="rp-cut" title={title || text}>
      {text}
    </span>
  ) : (
    <span className="rqv-none">—</span>
  )

function cellOf(c: RepositoryColumn, r: RepositoryRow): ReactNode {
  switch (c.key) {
    case 'name':
      return (
        <>
          <Tile kind="file" ext={r.fileFormat === 'docx' ? 'doc' : r.fileFormat || 'pdf'} />
          <span className="pb-row-name" title={r.name}>
            {orBlank(r.name)}
          </span>
        </>
      )
    case 'counterparty':
      // the first name and " +N"; every name on hover (legal-repository-document.r.several-counterparty-names-on-the-list)
      return <Cut text={counterpartyCell(r.counterparties)} title={r.counterparties.join(', ')} />
    case 'type':
      return <Cut text={r.typeLabel} />
    case 'status':
      return <StatusCell status={r.status} label={r.statusLabel} />
    case 'endDate':
      return r.endDate ? <span className="mx-due">{formatDay(r.endDate)}</span> : <span className="rqv-none">—</span>
    case 'source':
      return <SourceCell source={r.source} label={r.sourceLabel} />
  }
}

function RowLine({
  r,
  cols,
  inGroup = false,
  onOpen,
  onDownload,
  onDeleteRequest,
}: {
  r: RepositoryRow
  cols: RepositoryColumn[]
  /** under a group header: indented, its document icon in line after the header's chevron (legal-repository-document.r.one-level-of-grouping) */
  inGroup?: boolean
  onOpen: (r: RepositoryRow) => void
  onDownload: (r: RepositoryRow) => void
  onDeleteRequest: (r: RepositoryRow) => void
}) {
  return (
    <div
      className={`pb-tr pb-row${inGroup ? ' is-in-grp' : ''}`}
      role="row"
      tabIndex={0}
      onClick={() => onOpen(r)}
      onKeyDown={(e) => {
        // Enter on a focused row opens it (legal-repository-document.r.the-keyboard-way)
        if (e.key === 'Enter' && e.target === e.currentTarget) onOpen(r)
      }}
    >
      {cols.map((c, i) => (
        <span key={c.key} className={`pb-td rp-c-${c.key}${i === 0 ? ' pb-td-name' : ''}`} role="cell">
          {cellOf(c, r)}
        </span>
      ))}
      <span className="pb-td pb-td-act" role="cell" onClick={(e) => e.stopPropagation()}>
        <RowMore label={`Actions for ${r.name}`} items={rowMenuItems(r, { onOpen, onShare: openRepositoryShare, onDownload, onDeleteRequest })} />
      </span>
    </div>
  )
}

/** A ⋯ and its menu. */
function RowMore({ label, items }: { label: string; items: MenuEntry[] }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <>
      <button
        className="pb-row-more"
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={!!anchor}
        onClick={(e) => {
          e.stopPropagation()
          const el = e.currentTarget
          setAnchor((a) => (a ? null : el))
        }}
      >
        <MoreDots />
      </button>
      {anchor && <PopMenu anchor={anchor} items={items} onClose={() => setAnchor(null)} />}
    </>
  )
}

// ─── Groups ──────────────────────────────────────────────────────────────────────

/**
 * One group: its header, then its rows, read with `group` set to its value, 25 at a time.
 * Normally only once the header comes within reach, so grouping by a long list of
 * counterparties does not read every group at once — but the first N open groups (`eager`,
 * from firstScreenGroups) read right away on first show, reporting their first batch's state up
 * through `onFirstBatch` so the page knows when to stop showing its own loading state
 * (feature-repository-list item 1).
 */
function GroupSection({
  g,
  open,
  eager,
  seed,
  onFirstBatch,
  onRows,
  onToggle,
  state,
  today,
  cols,
  onOpen,
  onDownload,
  onDownloadGroup,
  onDeleteRequest,
  removedIds,
}: {
  g: RepositoryGroup
  open: boolean
  eager: boolean
  /** this group's own first batch, already read by the page-level `firstGroups` ask (LB-921):
   * `GroupRows` seeds its first page from it rather than asking for it again */
  seed?: { rows: RepositoryRow[]; hasMore: boolean }
  onFirstBatch: (key: string, s: GroupBatchState) => void
  onRows: (key: string, rows: RepositoryRow[]) => void
  onToggle: (to?: boolean) => void
  state: RepositoryUrlState
  today: string
  cols: RepositoryColumn[]
  onOpen: (r: RepositoryRow) => void
  onDownload: (r: RepositoryRow) => void
  onDownloadGroup: (g: RepositoryGroup) => void
  onDeleteRequest: (r: RepositoryRow) => void
  removedIds: Set<string>
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reached = useInReach(ref, open) || eager
  const name = groupName(state.group, g)
  return (
    <>
      <div
        ref={ref}
        className={`pb-tr rp-grp${open ? '' : ' is-shut'}`}
        role="row"
        tabIndex={0}
        aria-expanded={open}
        // screen readers hear the name and its count (legal-repository-document.r.a-group-header-says-its-name-and-count)
        aria-label={`${name}, ${documentsWord(g.count)}`}
        onClick={() => onToggle()}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return
          // Enter or Space toggles, ← closes, → opens (legal-repository-document.r.the-keyboard-way)
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onToggle()
          } else if (e.key === 'ArrowLeft' && open) onToggle(false)
          else if (e.key === 'ArrowRight' && !open) onToggle(true)
        }}
      >
        <span className="rp-grp-in" role="cell">
          <span className="rp-grp-chev">
            <GroupChev />
          </span>
          <span className="rp-grp-ic">
            <GroupKindIc by={state.group} />
          </span>
          <span className="rp-grp-t">{name}</span>
          <span className="rp-grp-n" aria-hidden="true">
            {g.count}
          </span>
          {/* keys are not stopped here: the header's own Enter and Space skip a key from inside it, and the ⋯ menu
              hears ↓ and ↑ on the page (legal-repository-document.r.the-keys-the-request-does-not-give, LB-1403) */}
          <span className="rp-grp-act" onClick={(e) => e.stopPropagation()}>
            <RowMore
              label={`Actions for ${name}`}
              // legal-repository-document.download-group, screen.repository-list.group-download-zip
              items={[{ label: 'Download ZIP', icon: 'download', run: () => onDownloadGroup(g) }]}
            />
          </span>
        </span>
      </div>
      {open && reached && (
        <GroupRows
          g={g}
          state={state}
          today={today}
          cols={cols}
          onOpen={onOpen}
          onDownload={onDownload}
          onDeleteRequest={onDeleteRequest}
          removedIds={removedIds}
          onFirstBatch={onFirstBatch}
          onRows={onRows}
          seed={seed}
        />
      )}
    </>
  )
}

function GroupRows({
  g,
  state,
  today,
  cols,
  onOpen,
  onDownload,
  onDeleteRequest,
  removedIds,
  onFirstBatch,
  onRows,
  seed,
}: {
  g: RepositoryGroup
  state: RepositoryUrlState
  today: string
  cols: RepositoryColumn[]
  onOpen: (r: RepositoryRow) => void
  onDownload: (r: RepositoryRow) => void
  onDeleteRequest: (r: RepositoryRow) => void
  removedIds: Set<string>
  onFirstBatch: (key: string, s: GroupBatchState) => void
  onRows: (key: string, rows: RepositoryRow[]) => void
  /** this group's own first batch, already read by the page-level ask (LB-921) */
  seed?: { rows: RepositoryRow[]; hasMore: boolean }
}) {
  const asked = JSON.stringify([state, today, g.value])
  const { at, list, loadMore, onBatch } = useBatches(asked)
  // the first batch's own state, reported up so a page-level coordinator can tell when every
  // first-screen group is back (ready or errored), whether this group is eager or reached by
  // scroll — reporting is cheap, and only the eager keys the page watches ever matter to it.
  const key = groupKey(g)
  useEffect(() => {
    onFirstBatch(key, list.failed ? 'error' : list.loading ? 'loading' : 'ready')
  }, [key, list.loading, list.failed, onFirstBatch])
  // its rows, kept by the page so a new read can hold them on screen (LB-850)
  useEffect(() => {
    onRows(key, list.rows)
  }, [key, list.rows, onRows])
  // LB-921: a seed already carries this group's first page (offset 0, read exactly as a batch 0
  // read would be) — feed it into batch 0, so `ListBatch` below never asks the server for it.
  // Filled again whenever the page's own read answers anew (a new `seed` object: the page builds
  // it from each answer), so a background re-read of the page — on a refocus, say — refreshes the
  // first groups too, and never leaves them on the rows of an older answer (hard part
  // hp.seeded-group-not-refreshed-by-background-refetch). The same object is never filled twice.
  const seededWith = useRef<{ asked: string; seed: object } | null>(null)
  useEffect(() => {
    if (!seed) return
    if (seededWith.current?.asked === asked && seededWith.current.seed === seed) return
    seededWith.current = { asked, seed }
    onBatch(0, { rows: seed.rows, loading: false, hasMore: seed.hasMore, refetch: () => undefined })
  }, [asked, seed, onBatch])
  return (
    <>
      {list.rows
        .filter((r) => !removedIds.has(r.id))
        .map((r) => (
          <RowLine key={r.id} r={r} cols={cols} inGroup onOpen={onOpen} onDownload={onDownload} onDeleteRequest={onDeleteRequest} />
        ))}
      {list.loading && (
        <div className="rp-grp-wait">
          <RingWords label="Loading…" />
        </div>
      )}
      {list.failed && (
        <div className="rp-grp-wait" role="alert">
          This group could not be loaded.{' '}
          <button className="pb-btn" type="button" onClick={list.retry}>
            Retry
          </button>
        </div>
      )}
      {/* batch 0 is already seeded above when `seed` is given: no `ListBatch` — and so no
          network call — asks for it again. Only its later pages ("more") ever call. */}
      {Array.from({ length: at + (list.hasMore ? 2 : 1) }, (_, i) => i)
        .filter((i) => !(seed && i === 0))
        .map((i) => (
          <ListBatch key={`${asked}:${i}`} at={i} state={state} today={today} group={g.value} onRead={onBatch} />
        ))}
      {!list.loading && !list.failed && (
        <ScrollMore hasMore={list.hasMore} loadingMore={list.loadingMore} failed={list.moreFailed} onMore={loadMore} onRetry={list.retry} count={list.rows.length} />
      )}
    </>
  )
}

const noop = () => {}

/**
 * The groups last shown, drawn as they were while a new read under the same grouping is out
 * (LB-850): the card fades them and they take no clicks; nothing here reads.
 */
function HeldGroups({
  held,
  closed,
  cols,
  removedIds,
}: {
  held: HeldGroupsView
  closed: Record<string, true>
  cols: RepositoryColumn[]
  removedIds: Set<string>
}) {
  return (
    <>
      {held.groups.map((g) => {
        const k = groupKey(g)
        const open = !closed[k]
        const name = groupName(held.group, g)
        return (
          <Fragment key={k}>
            <div className={`pb-tr rp-grp${open ? '' : ' is-shut'}`} role="row" aria-expanded={open} aria-label={`${name}, ${documentsWord(g.count)}`}>
              <span className="rp-grp-in" role="cell">
                <span className="rp-grp-chev">
                  <GroupChev />
                </span>
                <span className="rp-grp-ic">
                  <GroupKindIc by={held.group} />
                </span>
                <span className="rp-grp-t">{name}</span>
                <span className="rp-grp-n" aria-hidden="true">
                  {g.count}
                </span>
              </span>
            </div>
            {open &&
              (held.byKey[k] ?? [])
                .filter((r) => !removedIds.has(r.id))
                .map((r) => <RowLine key={r.id} r={r} cols={cols} inGroup onOpen={noop} onDownload={noop} onDeleteRequest={noop} />)}
          </Fragment>
        )
      })}
    </>
  )
}

/** True once the element has come within about a screen of the list's scroller; stays true. */
function useInReach(ref: React.RefObject<HTMLElement | null>, active: boolean) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen || !active) return
    let root: HTMLElement | null = null
    for (let p = el.parentElement; p; p = p.parentElement) {
      const y = getComputedStyle(p).overflowY
      if (y === 'auto' || y === 'scroll') {
        root = p
        break
      }
    }
    const io = new IntersectionObserver((s) => s.some((x) => x.isIntersecting) && setSeen(true), { root, rootMargin: GROUP_REACH_MARGIN })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, seen, active])
  return seen
}

// ─── The End date menu (legal-repository-document.r.end-date-windows-count-from-today) ──

const iso = (d: Date) => todayIso(d)

const CALENDAR = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.8" y="5" width="16.4" height="14.5" rx="2.2" />
    <path d="M3.8 9.6h16.4M8.5 3.4v3.2M15.5 3.4v3.2" />
  </svg>
)
const CHEVRON_RIGHT = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

function EndDateMenu({
  anchor,
  onClose,
  value,
  facets,
  today,
  loading,
  onChange,
}: {
  anchor: HTMLElement
  onClose: () => void
  value: RepositoryFilters['endDate']
  facets: RepositoryFacet[]
  today: string
  /** the list's first read is still out: show only a loading note, never a 0 count
   * (legal-repository-document.r.the-list-loads-as-the-intake-list-does, LB-880) */
  loading: boolean
  onChange: (v: RepositoryFilters['endDate']) => void
}) {
  const [view, setView] = useState<'list' | 'calendar'>('list')
  // Back from the days puts the focus on Custom range… again, not on the page body (the row it was
  // on is drawn again; legal-repository-document.r.the-keys-the-request-does-not-give, LB-1404)
  const wasCalendar = useRef(false)
  const listRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (view === 'calendar') wasCalendar.current = true
    else if (wasCalendar.current) listRef.current?.querySelector<HTMLButtonElement>('.rp-cal-go')?.focus()
  }, [view])
  const hasRange = !!value.from && !!value.to
  const countOf = (w: EndWindow) => facets.find((f) => f.value === w)?.count ?? 0
  const toggle = (w: EndWindow) =>
    onChange({ ...value, windows: value.windows.includes(w) ? value.windows.filter((x) => x !== w) : [...value.windows, w] })
  return (
    <Popover anchor={anchor} onClose={onClose} className={`mx-fpop is-one rp-endpop${view === 'calendar' ? ' is-cal' : ''}`} label="End date">
      {view === 'list' ? (
        loading ? (
          <div className="mx-fpop-secs">
            <div className="mx-fpop-sec">
              <RingNote label="Loading…" />
            </div>
          </div>
        ) : (
          <div className="mx-fpop-secs" ref={listRef}>
            <div className="mx-fpop-sec">
              {END_WINDOWS.map((w) => {
                const on = value.windows.includes(w)
                return (
                  <button key={w} className={`mx-fpop-opt${on ? ' is-on' : ''}`} type="button" role="menuitemcheckbox" aria-checked={on} onClick={() => toggle(w)}>
                    <span className="mx-fpop-box">{TICK}</span>
                    <span className="mx-fpop-t">{END_WINDOW_LABEL[w]}</span>
                    <span className="mx-fpop-n">{countOf(w)}</span>
                  </button>
                )
              })}
            </div>
            <div className="mx-fpop-sec">
              <div className="rp-gopt">
                <button className={`mx-fpop-opt rp-cal-go${hasRange ? ' is-on' : ''}`} type="button" aria-haspopup="dialog" onClick={() => setView('calendar')}>
                  <span className="rp-cal-ic">{CALENDAR}</span>
                  {/* a long range is cut with …; the whole range shows on pointing at it */}
                  <span className="mx-fpop-t" title={hasRange ? rangeLabel(value.from, value.to) : undefined}>
                    {hasRange ? rangeLabel(value.from, value.to) : 'Custom range…'}
                  </span>
                  <span className="mx-fpop-n rp-cal-chev">{CHEVRON_RIGHT}</span>
                </button>
                {hasRange && (
                  <button className="rp-gx" type="button" aria-label="Remove the range" title="Remove the range" onClick={() => onChange({ ...value, from: '', to: '' })}>
                    <X />
                  </button>
                )}
              </div>
            </div>
          </div>
        )
      ) : (
        <RangeCalendar
          today={today}
          start={{ start: value.from, end: value.to }}
          onBack={() => setView('list')}
          onApply={(p) => {
            onChange({ ...value, from: p.start, to: p.end })
            onClose()
          }}
        />
      )}
    </Popover>
  )
}

/** The range calendar, inside the End date menu: built from the app's calendar parts
 *  (components/ui/calendar.tsx: the same header, day → month → year, weekday labels and day cells),
 *  with no Today link (screen.repository-end-date-calendar: "Back and Apply" only). */
function RangeCalendar({
  today,
  start,
  onBack,
  onApply,
}: {
  today: string
  start: RangePicks
  onBack: () => void
  onApply: (p: RangePicks) => void
}) {
  // reopening a range starts from it
  const [picks, setPicks] = useState<RangePicks>(start)
  const first = start.start || today
  // the header, its three views (day → month → year) and the month/year grids are the app's
  // own date picker's, shared from components/ui/calendar.tsx (LB-886: reaching a date two years out took
  // 24 arrow clicks with only a month-at-a-time header)
  const nav = useCalendarView(new Date(Number(first.slice(0, 4)), Number(first.slice(5, 7)) - 1, 1))
  const { shown, view } = nav
  const grid = monthGrid(shown.getFullYear(), shown.getMonth())
  const gridRef = useRef<HTMLDivElement>(null)
  // arrow keys move between days, a week up or down (legal-repository-document.r.the-keys-the-request-does-not-give)
  const arrows = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (view !== 'day') return
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (!by) return
    const days = [...(gridRef.current?.querySelectorAll<HTMLButtonElement>('[data-calendar-day]') ?? [])]
    const i = days.indexOf(document.activeElement as HTMLButtonElement)
    if (i < 0) return
    e.preventDefault()
    days[Math.max(0, Math.min(days.length - 1, i + by))]?.focus()
  }
  // opened from Custom range… by keys, the focus goes onto a day, not the page body: the first day
  // picked, else today, else the 1st of the month shown (LB-1404)
  useEffect(() => {
    const days = [...(gridRef.current?.querySelectorAll<HTMLButtonElement>('[data-calendar-day]') ?? [])]
    const at = (d: string) => (d ? days.find((b) => b.getAttribute('aria-label') === formatDay(d)) : undefined)
    ;(at(start.start) ?? at(today) ?? days.find((b) => !b.hasAttribute('data-outside')))?.focus()
    // once, as the days are first drawn
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="rp-cal">
      <CalendarHead nav={nav} />
      {view === 'day' && (
        <>
          <CalendarWeekdays />
          <div className="grid grid-cols-7 gap-px" role="grid" data-calendar-days="" ref={gridRef} onKeyDown={arrows}>
            {grid.map(({ date, inMonth }) => {
              const day = iso(date)
              const end = day === picks.start || day === picks.end
              return (
                <button
                  key={day}
                  className={cn(dayCellClass({ inMonth, isToday: day === today, isOn: end }), !end && inRange(picks, day) && 'rp-in')}
                  data-calendar-day=""
                  data-outside={inMonth ? undefined : ''}
                  type="button"
                  role="gridcell"
                  aria-label={formatDay(day)}
                  aria-pressed={end}
                  onClick={() => setPicks((p) => pickDay(p, day))}
                >
                  {date.getDate()}
                </button>
              )
            })}
          </div>
        </>
      )}
      <CalendarZoomGrid nav={nav} />
      <p className="rp-cal-line" aria-live="polite">
        {rangeLine(picks)}
      </p>
      <div className="rp-cal-foot">
        <button className="mx-link" type="button" onClick={onBack}>
          Back
        </button>
        <button className="pb-btn pb-btn--primary" type="button" disabled={!picks.start || !picks.end} onClick={() => onApply(picks)}>
          Apply
        </button>
      </div>
    </div>
  )
}

