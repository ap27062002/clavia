// Intake (the reference's intakeView, INTAKE_FX.columns v2): what the business
// asks legal for, one row each, read live from legal_request (LB-72) through the
// data layer's adapter. Drafts and deleted requests are never listed.
//
// Every narrowing here is a SERVER filter and the list is paged, which is the only shape
// that stays honest as intake grows: a view, the filters and the search box all go into
// the read, and the rows come back by (status, due) with `id` as the tiebreak so a tie
// never repeats or skips a row between pages. Deriving a filter's choices from the rows
// on screen — which is what the seeded version did — would offer only the values that
// happen to be on page one.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { readListUrl, writeListUrl, type ListUrlState } from './intakeUrl'
import {
  DUE_WINDOWS,
  DUE_WINDOW_LABEL,
  REQUESTS_PAGE_SIZE,
  REQUEST_STATUS_LABEL,
  SOURCE_LABEL,
  UNASSIGNED,
  labelOf,
  memberName,
  useMemberIndex,
  useRequestCount,
  useRequestsPage,
  useSoftDeleteRequest,
  useRefresh,
  failureMessage,
  ENTITY,
  type DueWindow,
  type RequestFilters,
  type RequestRow,
  type RequestView,
} from '@/data'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { pageSay } from './pageSay'
import { NavIcon } from '@/clavia/icons'
import { ListTable, type ListColumn } from '@/clavia/shared/ListPage'
import { FilterPop, WaysMenu } from '@/clavia/shared/Menus'
import { ClaviaQuill } from '@/clavia/Quill'
import { Face } from '@/clavia/shared/Face'
import RequestForm from '@/clavia/intake/RequestForm'
import {
  AssigneeButton,
  Due,
  Person,
  Source,
  STATUS_STYLE,
  StatusButton,
  DueButton,
  channelByKey,
  isOpen,
  useFollow,
  useStatusMove,
} from '@/clavia/intake/common'

const VIEW_KEYS: readonly RequestView[] = ['open', 'unassigned', 'mine', 'following', 'all']
const VIEWS: { k: RequestView; label: string }[] = [
  { k: 'open', label: 'Open' },
  { k: 'unassigned', label: 'Unassigned' },
  { k: 'mine', label: 'Assigned to Me' },
  { k: 'following', label: 'Following' },
  { k: 'all', label: 'All' },
]

/**
 * The filters, in the reference's order: Status · Assigned to · Submitted by · Source · Due
 * (pm:request-2026-10-28.md:31). Each is a closed set the OBJECT declares — not a set read
 * off the page.
 */
type FilterKey = 'statuses' | 'assignees' | 'submitters' | 'sources' | 'due'
const FILTER_ORDER: { key: FilterKey; label: string }[] = [
  { key: 'statuses', label: 'Status' },
  { key: 'assignees', label: 'Assigned to' },
  { key: 'submitters', label: 'Submitted by' },
  { key: 'sources', label: 'Source' },
  { key: 'due', label: 'Due' },
]
const NO_FILTERS: Record<FilterKey, string[]> = { statuses: [], assignees: [], submitters: [], sources: [], due: [] }
const STATUS_CHOICES = (['new', 'progress', 'waiting', 'done', 'cancelled'] as const).map((k) => ({
  key: k,
  label: REQUEST_STATUS_LABEL[k],
}))

/** What a filter set asks the server for. */
const toFilters = (view: RequestView, p: Record<FilterKey, string[]>, meId?: string): RequestFilters => ({
  view,
  statuses: p.statuses,
  sources: p.sources,
  assignees: p.assignees,
  submitters: p.submitters,
  due: p.due[0] as DueWindow | undefined,
  meId,
})

/** How many rows a filter set lists, as the reference's faint number beside a choice. */
function Count({ filters, className = 'mx-fpop-n' }: { filters: RequestFilters; className?: string }) {
  const n = useRequestCount(filters)
  return <span className={className}>{n ?? ''}</span>
}

const Chev = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)
/* the prototype's form glyph (modules-work.js MX_FORM_IC), for Fill in a form */
const FORM_IC = (
  <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4.5" y="3" width="15" height="18" rx="2.5" />
    <path d="M8 8h8M8 12h8M8 16h4.5" />
  </svg>
)

/** How long the search box waits after the last keystroke before it reads. */
const SEARCH_PAUSE_MS = 300

const shortDate = (epoch?: number) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? new Date(epoch).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
    : '—'

export default function IntakeListScreen() {
  const navigate = useNavigate()
  // THE VIEW, FILTERS, SEARCH AND PAGE LIVE IN THE ADDRESS (LB-176), as Atlas keeps a list's
  // view in its own: /intake?view=following&status=new,waiting&q=acme&page=2. A reload,
  // Back/Forward or a shared link opens the same list. Defaults are left out of it.
  const [params, setParams] = useSearchParams()
  const listState = readListUrl(params, VIEW_KEYS, 'open')
  const { view, picked, page, q: query } = listState
  // Any change to what is asked for goes back to the first page in the SAME write, so a
  // narrower filter cannot land the list on a page that no longer exists.
  // A patch, or a function of the address AS IT IS NOW: a change computed from the render's
  // copy could drop another change landing in the same tick.
  type ListPatch = Partial<ListUrlState<RequestView>>
  const setList = (patch: ListPatch | ((now: ListUrlState<RequestView>) => ListPatch), replace = false) =>
    setParams(
      (p) => {
        const now = readListUrl(p, VIEW_KEYS, 'open')
        const change = typeof patch === 'function' ? patch(now) : patch
        const asks = 'view' in change || 'picked' in change || 'q' in change
        return writeListUrl(p, { ...now, ...(asks ? { page: 0 } : {}), ...change }, 'open')
      },
      { replace },
    )
  const setView = (v: RequestView) => setList({ view: v })
  const setPicked = (next: Record<FilterKey, string[]> | ((p: Record<FilterKey, string[]>) => Record<FilterKey, string[]>)) =>
    setList((now) => ({ picked: typeof next === 'function' ? next(now.picked) : next }))
  const setPage = (next: number | ((p: number) => number)) =>
    setList((now) => ({ page: typeof next === 'function' ? next(now.page) : next }))
  // What is typed, and what has been SENT. The search box reads the server, so the two
  // are kept apart and the read waits for a pause in typing — otherwise every keystroke
  // is its own request. Typing replaces the address rather than adding a history entry.
  const [typed, setTyped] = useState(query)
  // The box follows the address when the address moves on its own (Back, Forward, a link),
  // and never when it is only catching up with what was typed here.
  const sent = useRef(query)
  if (query !== sent.current) {
    sent.current = query
    if (typed !== query) setTyped(query)
  }
  const setQuery = (q: string) => {
    if (q === query) return
    sent.current = q
    setList({ q }, true)
  }
  const [pop, setPop] = useState<{ key: string; anchor: HTMLElement } | null>(null)
  const closePop = () => setPop(null)

  const [form, setForm] = useState(false)

  const index = useMemberIndex()
  const meId = index.current?.id
  const filters = useMemo<RequestFilters>(() => toFilters(view, picked, meId), [view, picked, meId])
  const { data, loading, error, hasMore, total } = useRequestsPage({ filters, page, query })
  const rows = data ?? []
  const { move } = useStatusMove(index)
  const follow = useFollow(index)

  // DELETE FROM A ROW (screen.intake-list.row-delete, dec.2026-10-28.delete-is-a-hard-delete).
  // The pending ROW is the dialog's state, not a boolean: the menu that opened it is gone by
  // the time the dialog is answered, so the row has to be held somewhere that outlives it.
  const { setRemoved, isPending: deleting } = useSoftDeleteRequest()
  const deleteGate = useOneAtATime()
  const refresh = useRefresh()
  const [confirmRow, setConfirmRow] = useState<RequestRow | null>(null)
  // Lawyer or admin, Vinay's answer of 2026-10-30. Wider than the still-open
  // `q.obj-lb-request-delete-who-may`, which recommends admins only — see RequestPage.
  const mayDelete = index.current?.role === 'admin' || index.current?.role === 'lawyer'

  const removeRow = (row: RequestRow) =>
    deleteGate.run(async () => {
      if (deleting) return
      try {
        await setRemoved({ id: row.id, removed: true })
        refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
        toast.success(`${row.request_key} is deleted.`, {
          duration: 10000,
          action: {
            label: 'Undo',
            onClick: () => {
              void (async () => {
                try {
                  await setRemoved({ id: row.id, removed: false })
                  refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
                  toast.success(`${row.request_key} is back`)
                } catch (failure) {
                  toast.error(failureMessage(failure, `${row.request_key} could not be restored.`))
                }
              })()
            },
          },
        })
      } catch (failure) {
        // The automation's sentence: it names the contract that blocks the delete, or says
        // what has already gone when a part-way failure leaves rows irrecoverable.
        toast.error(failureMessage(failure, `${row.request_key} could not be deleted.`))
      }
    })

  // Any change to what is being asked for starts at the first page again — otherwise a
  // narrower filter can land the list on a page that no longer exists.
  // Due is one window, and Unassigned stands alone among the people: the read's filters
  // only AND, so neither "Overdue or Later" nor "nobody or Grace" can be asked for.
  const narrow = <K extends FilterKey>(key: K, value: string) =>
    setPicked((p) => {
      const on = p[key]
      if (on.includes(value)) return { ...p, [key]: on.filter((x) => x !== value) }
      if (key === 'due') return { ...p, due: [value] }
      if (key === 'assignees')
        return { ...p, assignees: value === UNASSIGNED ? [UNASSIGNED] : [...on.filter((x) => x !== UNASSIGNED), value] }
      return { ...p, [key]: [...on, value] }
    })
  // a timer is an external system, which is what an effect is for
  useEffect(() => {
    const t = setTimeout(() => setQuery(typed), SEARCH_PAUSE_MS)
    return () => clearTimeout(t)
  }, [typed])

  const legal = useMemo(() => index.members.filter((m) => m.side === 'legal'), [index.members])
  const business = useMemo(() => index.members.filter((m) => m.side !== 'legal'), [index.members])

  const columns: ListColumn<RequestRow>[] = [
    { key: 'id', label: 'Request #', cellClass: 'pb-td-name', render: (r) => <span className="mx-req-id">{r.request_key}</span> },
    { key: 'title', label: 'Request', render: (r) => <span className="pb-row-name">{r.title ?? 'Untitled request'}</span> },
    { key: 'status', label: 'Status', render: (r) => <StatusButton r={r} index={index} /> },
    { key: 'assignee', label: 'Assigned to', render: (r) => <AssigneeButton r={r} index={index} /> },
    {
      key: 'submitter',
      label: 'Submitted by',
      render: (r) => {
        const name = memberName(index, r.submitter) ?? r.submitter_name ?? null
        return name ? (
          <span className="mx-dlg">
            <Person name={name} />
            {name}
          </span>
        ) : (
          <span className="rqv-none">—</span>
        )
      },
    },
    { key: 'created', label: 'Created on', render: (r) => <span className="mx-created">{shortDate(r.created_at)}</span> },
    // EDITABLE (LB-136), like Status and Assigned to beside it. It was the one field on this
    // row that had to be changed by opening the request, and it is the one most often re-planned.
    { key: 'due', label: 'Due date', render: (r) => <DueButton r={r} done={!isOpen(r)} /> },
    { key: 'source', label: 'Source', render: (r) => <Source r={r} /> },
  ]

  const activeFilters = (Object.keys(picked) as FilterKey[]).reduce((n, k) => n + picked[k].length, 0)
  const nameOf = (key: FilterKey, v: string): string => {
    if (key === 'statuses') return labelOf(REQUEST_STATUS_LABEL, v) || v
    if (key === 'sources') return labelOf(SOURCE_LABEL, v) || v
    if (key === 'due') return DUE_WINDOW_LABEL[v as DueWindow] ?? v
    if (v === UNASSIGNED) return 'Unassigned'
    const m = index.byId.get(v)
    return m?.full_name ?? m?.member_key ?? v
  }
  const toolbar = (
    <div className="mx-drops">
      <button className="mx-dd is-view" type="button" aria-haspopup="menu" aria-expanded={pop?.key === 'view'} onClick={(e) => (e.stopPropagation(), setPop({ key: 'view', anchor: e.currentTarget }))}>
        {VIEWS.find((v) => v.k === view)!.label}
        <Count filters={filters} className="mx-dd-n" />
        <span className="mx-dd-c">
          <Chev />
        </span>
      </button>
      <span className="mx-drops-sep" />
      {FILTER_ORDER.map((f) => {
        const on = picked[f.key]
        return (
          <button key={f.key} className={`mx-dd${on.length ? ' is-on' : ''}`} type="button" aria-haspopup="true" aria-expanded={pop?.key === f.key} onClick={(e) => (e.stopPropagation(), setPop({ key: f.key, anchor: e.currentTarget }))}>
            {on.length ? `${f.label}: ${nameOf(f.key, on[0])}${on.length > 1 ? ` +${on.length - 1}` : ''}` : f.label}
            <span className="mx-dd-c">
              <Chev />
            </span>
          </button>
        )
      })}
      {activeFilters > 0 && (
        <button className="mx-dd" type="button" onClick={() => setPicked(NO_FILTERS)}>
          Clear filters
        </button>
      )}
    </div>
  )

  const filterPop = (() => {
    if (!pop) return null
    if (pop.key === 'new')
      return (
        <WaysMenu
          anchor={pop.anchor}
          onClose={closePop}
          ways={[
            { key: 'ai', name: 'Submit with AI', desc: 'Say what you need in your own words, and Clavia fills in the request.', icon: <ClaviaQuill tone="paper" className="pb-way-quill" /> },
            { key: 'form', name: 'Fill in a form', desc: 'Answer a few short questions about the work and the deal.', icon: FORM_IC },
          ]}
          // Submit with AI opens the Clavia Intake agent (LB-99, dec.2026-10-29.submit-with-ai-opens-the-agent).
          // It used to open a /chat thread whose request turn was a simulation: it filled a
          // draft in the browser and added the "request" to a browser store, so nothing was
          // stored and the number it showed was gone on reload. The agent writes a real draft
          // row (Legal Intake | Update Draft) and submits it through Legal Intake | Create
          // Request, so the number it gives back is the stored one.
          onPick={(k) => (k === 'ai' ? navigate('/assistant') : setForm(true))}
        />
      )
    if (pop.key === 'view')
      return (
        <FilterPop
          one
          anchor={pop.anchor}
          onClose={closePop}
          label="View"
          options={VIEWS.map((x) => ({ key: x.k, label: x.label, on: x.k === view, n: <Count filters={toFilters(x.k, picked, meId)} /> }))}
          onToggle={(k) => setView(k as RequestView)}
        />
      )
    const key = pop.key as FilterKey
    const f = FILTER_ORDER.find((x) => x.key === key)
    if (!f) return null
    const on = picked[key]
    // each choice's count is the list as it stands, with this filter set to that one choice
    const countOf = (value: string) => <Count filters={toFilters(view, { ...picked, [key]: [value] }, meId)} />
    const people = key === 'assignees' ? legal : key === 'submitters' ? business : []
    const choices: { key: string; label: string; mark?: ReactNode }[] =
      key === 'statuses'
        ? STATUS_CHOICES.map((c) => ({
            ...c,
            mark: <span className="mx-st-mi mx-fpop-st" style={{ color: STATUS_STYLE[c.key].color }} dangerouslySetInnerHTML={{ __html: STATUS_STYLE[c.key].svg }} />,
          }))
        : key === 'sources'
          ? Object.entries(SOURCE_LABEL).map(([code, label]) => {
              const ch = channelByKey(code)
              return { key: code, label, mark: ch ? <img className="mx-fpop-av mx-fpop-logo" src={ch.logo} alt="" /> : undefined }
            })
          : key === 'due'
            ? DUE_WINDOWS.map((w) => ({ key: w, label: DUE_WINDOW_LABEL[w] }))
            : [
                ...(key === 'assignees' ? [{ key: UNASSIGNED, label: 'Unassigned', mark: <span className="mx-fpop-none mx-fpop-av" aria-hidden="true" /> }] : []),
                // you first, then everyone else, as the reference orders its people
                ...[...people]
                  .sort((a, b) => Number(b.id === meId) - Number(a.id === meId))
                  .map((m) => {
                    const n = m.full_name ?? m.member_key
                    return { key: m.id, label: m.id === meId ? `${n} (You)` : n, mark: <Face name={n} className="pb-av mx-fpop-av" /> }
                  }),
              ]
    return (
      <FilterPop
        anchor={pop.anchor}
        onClose={closePop}
        label={f.label}
        note={(key === 'assignees' || key === 'submitters') && index.loading ? 'Loading people…' : undefined}
        options={choices.map((c) => ({ ...c, on: on.includes(c.key), n: countOf(c.key) }))}
        onToggle={(v) => narrow(key, v)}
      />
    )
    return null
  })()

  const first = page * REQUESTS_PAGE_SIZE
  const pager =
    rows.length > 0 || page > 0 ? (
      <div className="flex items-center justify-end gap-3 px-4 py-2.5">
        {/* "1–25" alone does not say whether you are near the end. The read already asks for
            the count (`includeTotalCount`) and `useStorage` hands it back, so the footer was
            throwing away the one number that makes the range mean anything. It stays silent
            when the server states no total rather than guessing one from the page size. */}
        <span className="mx-created">{pageSay(first, rows.length, total)}</span>
        <button className="pb-btn" type="button" disabled={page === 0 || loading} onClick={() => setPage((p) => Math.max(0, p - 1))}>
          Previous
        </button>
        <button className="pb-btn" type="button" disabled={!hasMore || loading} onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>
    ) : null

  return (
    // `lb-intake`: the columns that step out at narrower widths (clavia.css, "Intake list at narrower widths")
    <div className="pb mx is-list lb-intake">
      <header className="lib-head pb-head">
        <h1 className="view-title">Intake</h1>
        <div className="mx-head-ctas">
          <button className="pbv-icon mx-rules-btn" type="button" aria-label="Intake settings" title="Intake Settings" onClick={() => navigate('/settings/rules')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 8h9" />
              <path d="M17 8h3" />
              <circle cx="15" cy="8" r="2.2" />
              <path d="M4 16h3" />
              <path d="M11 16h9" />
              <circle cx="9" cy="16" r="2.2" />
            </svg>
          </button>
          <button className="btn btn--primary pb-new" type="button" aria-haspopup="menu" aria-expanded={pop?.key === 'new'} onClick={(e) => (e.stopPropagation(), setPop({ key: 'new', anchor: e.currentTarget }))}>
            <NavIcon name="plus" className="ico ico-14" />
            New Request
          </button>
        </div>
      </header>
      <ListTable
        label="Intake"
        items={rows}
        toolbar={toolbar}
        getId={(r) => r.id}
        columns={columns}
        tabs={[]}
        cols="minmax(76px, 1fr) minmax(190px, 2.2fr) minmax(116px, 1fr) minmax(92px, 1fr) minmax(116px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr) minmax(80px, 1fr) 28px"
        searchPlaceholder="Search intake"
        onQuery={setTyped}
        searchValue={typed}
        searchText={(r) => `${r.request_key} ${r.title ?? ''}`}
        rowHref={(r) => `/intake/${r.request_key}`}
        loading={loading}
        errorLabel={error ? 'Intake could not be loaded. Try again in a moment.' : undefined}
        // EMPTY (LB-185). A filter that leaves nothing is not an empty view: saying "everything
        // the business asked for is done" there would report the filter as the state of the
        // work. It says what narrowed the list and offers the way back instead.
        emptyIcon={activeFilters > 0 ? 'search' : view === 'unassigned' ? 'people' : 'inbox'}
        emptyTitle={
          activeFilters > 0
            ? 'No requests match these filters'
            : !index.current && !index.loading && (view === 'mine' || view === 'following')
              ? 'You are not on the team yet'
              : view === 'open'
                ? 'No open requests'
                : view === 'mine'
                  ? 'Nothing assigned to you'
                  : view === 'unassigned'
                    ? 'Nothing unassigned'
                    : view === 'following'
                      ? 'Not following anything'
                      : 'No requests yet'
        }
        emptyAction={activeFilters > 0 ? { label: 'Clear filters', onClick: () => setPicked(NO_FILTERS) } : undefined}
        emptyLabel={
          activeFilters > 0
            ? 'Take a filter off, or clear them all to see every request in this view.'
            : // The two personal views cannot say anything about "you" when we do not know who
          // you are. Since LB-106 the member comes from the platform session, so a session
          // no member row claims resolves to nobody and `requestWhere` correctly narrows
          // both views to nothing — but "Nothing is with you right now" would report that
          // as an empty workload rather than as an unknown person, and the two call for
          // different actions.
          !index.current && !index.loading && (view === 'mine' || view === 'following')
            ? 'You have no member record in this workspace, so there is nothing to show here. An administrator must add you to the team.'
            : view === 'open'
              ? 'No open requests. Everything the business asked for is done.'
              : view === 'mine'
                ? 'Nothing is with you right now.'
                : view === 'unassigned'
                  ? 'Every open request has someone on it.'
                  : view === 'following'
                    ? 'You are not following any request.'
                    : 'No requests yet. The first ask from the business will show up here.'
        }
        footer={pager}
        rowMenu={(r) => [
          { label: 'Open', icon: 'files', onSelect: () => navigate(`/intake/${r.request_key}`) },
          // FOLLOW (screen.intake-list.row-follow): the request page's own toggle, so the row and
          // the page write the same followers list. Not offered to someone with no id to record.
          ...(follow.canFollow
            ? [
                {
                  label: follow.following(r) ? 'Unfollow' : 'Follow',
                  icon: 'look' as const,
                  onSelect: () => void follow.toggle(r),
                },
              ]
            : []),
          // NO REOPEN. A request that is finished stays finished: product answered
          // `q.obj-lb-request-reopen-a-done-request` with "no: Done is the end, and Reopen
          // is taken off the row menu". A closed row's menu offers only Open.
          //
          // This takes the control away from a CANCELLED request too, not only a done one.
          // `isOpen` is false for both (common.tsx: `statusOf(r) !== 'done' && statusOf(r)
          // !== 'cancelled'`), so the branch removed here was offering to reopen a cancelled
          // request as well. The answer is to drop the control, not to narrow it to one
          // status.
          //
          // A request that genuinely has to come back is moved with the status control on
          // the request page — a deliberate act on the request itself rather than one item
          // in a list-row menu. `move` is still used just above for Mark as Completed.
          ...(isOpen(r)
            ? [{ label: 'Mark as Completed', icon: 'use' as const, onSelect: () => void move(r, 'done') }]
            : []),
          // DELETE. Last, separated and marked danger, so it is not adjacent to Open in a
          // menu where the rows are one click apart. It only opens the dialog.
          ...(mayDelete
            ? [{ label: 'Delete Request', icon: 'trash' as const, danger: true, separator: true, onSelect: (row: RequestRow) => setConfirmRow(row) }]
            : []),
        ]}
      />
      {filterPop}
      {form && <RequestForm onClose={() => setForm(false)} />}

      {/* Same warning as the request page's, and for the same reason: `t.no-warning` requires
          the words to name the thread and the replies the person who asked can read. A row
          menu makes a delete cheaper to reach than the request page does, so the sentence
          matters more here, not less. */}
      <AlertDialog open={!!confirmRow} onOpenChange={(o) => !o && setConfirmRow(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {confirmRow?.request_key}?</AlertDialogTitle>
            <AlertDialogDescription>
              It stops showing on Intake, with its thread and its documents. It is not
              gone — Undo in the message, or ask an administrator to put it back.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep this request</AlertDialogCancel>
            <AlertDialogAction
              disabled={deleting || deleteGate.busy}
              onClick={() => {
                const row = confirmRow
                setConfirmRow(null)
                if (row) void removeRow(row)
              }}
            >
              Delete it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
