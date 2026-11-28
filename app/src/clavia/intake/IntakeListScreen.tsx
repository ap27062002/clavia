// Intake (the reference's intakeView, INTAKE_FX.columns v2): what the business
// asks legal for, one row each, read live from legal_request (LB-72) through the
// data layer's adapter. Drafts and deleted requests are never listed.
//
// Every narrowing here is a SERVER filter and the list is read in batches as you scroll,
// which is the only shape that stays honest as intake grows: a view, the filters and the
// search box all go into the read, and the rows come back by (status, due) with `id` as the
// tiebreak so a tie never repeats or skips a row between batches. Deriving a filter's choices from the rows
// on screen — which is what the seeded version did — would offer only the values that
// happen to be on page one.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { readListSort, readListUrl, writeListSort, writeListUrl, type ListUrlState } from './intakeUrl'
import {
  DUE_OPTIONS,
  DUE_OPTION_LABEL,
  REQUEST_STATUS_LABEL,
  SOURCE_LABEL,
  isLegalAdmin,
  useSignedInUser,
  type RequestSort,
  REQUEST_SORT_FIELD,
  isManualSource,
  sourceLabel,
  UNASSIGNED,
  OTHER_PEOPLE,
  followerId,
  labelOf,
  personName,
  usePeople,
  useRequestCount,
  useRequestsPage,
  useDeleteRequest,
  useRefresh,
  failureMessage,
  ENTITY,
  type DueOption,
  type RequestFilters,
  type RequestRow,
  type RequestView,
} from '@/data'
import { toast } from 'sonner'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { requestDeleteLead, requestDeleteTitle } from '@/clavia/intake/requestDelete'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { ScrollMore } from '@/clavia/shared/ScrollMore'
import { mergeBatches, type BatchRead } from '@/clavia/shared/scrollBatches'
import { NavIcon } from '@/clavia/icons'
import { ListTable, type ListColumn } from '@/clavia/shared/ListPage'
import { RingWords } from '@/clavia/shared/Ring'
import { FilterPop, WaysMenu } from '@/clavia/shared/Menus'
import { ClaviaQuill } from '@/clavia/Quill'
import { Face } from '@/clavia/shared/Face'
import RequestForm from '@/clavia/intake/RequestForm'
import { peopleChoices, togglePeople, withAppUsers } from '@/clavia/intake/peopleFilter'
import {
  AssigneeButton,
  Due,
  Person,
  Source,
  ManualMark,
  REQUEST_STATUSES,
  STATUS_STYLE,
  StatusButton,
  DueButton,
  channelByKey,
  isOpen,
} from '@/clavia/intake/common'

const VIEW_KEYS: readonly RequestView[] = ['open', 'unassigned', 'mine', 'following', 'all']
const SORT_KEYS = Object.keys(REQUEST_SORT_FIELD) as RequestSort['key'][]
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
/** The filter's status choices, from the one list the menu uses, so the two never drift. */
const STATUS_CHOICES = REQUEST_STATUSES.map((k) => ({ key: k, label: REQUEST_STATUS_LABEL[k] }))

/** What a filter set asks the server for. `appUserIds` is what Other people leaves out. */
const toFilters = (view: RequestView, p: Record<FilterKey, string[]>, appUserIds: readonly string[]): RequestFilters =>
  withAppUsers(
    {
      view,
      statuses: p.statuses,
      sources: p.sources,
      assignees: p.assignees,
      submitters: p.submitters,
      due: p.due[0] as DueOption | undefined,
    },
    appUserIds,
  )

/**
 * How many rows a filter set lists, as the reference's faint number beside a choice.
 *
 * NEVER BLANK (asked 2026-11-02). A count going blank while its read is out, then coming
 * back, shifted the whole filter bar on every tick. So while a new count is read the last
 * one stays, and before any count has answered the place says 0 — both drawn faint
 * (`is-reading`), so a number that is not yet the answer does not read as one.
 */
function Count({ filters, className = 'mx-fpop-n' }: { filters: RequestFilters; className?: string }) {
  const n = useRequestCount(filters)
  const last = useRef<number | undefined>(undefined)
  if (typeof n === 'number') last.current = n
  // a failed count is a dash, not a faint 0 that stays busy forever
  if (n === null) return <span className={className}>{last.current ?? '–'}</span>
  return (
    <span className={`${className}${n === undefined ? ' is-reading' : ''}`} aria-busy={n === undefined}>
      {n ?? last.current ?? 0}
    </span>
  )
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
  // THE VIEW, FILTERS AND SEARCH LIVE IN THE ADDRESS (LB-176), as Atlas keeps a list's view in
  // its own: /intake?view=following&status=new,waiting&q=acme. A reload, Back/Forward or a
  // shared link opens the same list. Defaults are left out of it. How far you scrolled is
  // not: the list loads as you scroll, and opens at the top.
  const [params, setParams] = useSearchParams()
  // A request opened from here carries this address, so its ← Intake comes back to the same
  // view, filters and search (LB-898); a link opened on its own has none and goes to /intake.
  const from = useLocation().search
  const listState = readListUrl(params, VIEW_KEYS, 'open')
  // an old link's `page` (from when this list had Previous and Next) leaves the address
  const oldPage = params.has('page')
  useEffect(() => {
    if (oldPage) setParams((p) => { const next = new URLSearchParams(p); next.delete('page'); return next }, { replace: true })
  }, [oldPage, setParams])
  // an old link's `source=form` or `source=chat` (from when each was a choice of its own) says
  // Manual now, so it becomes the one Manual choice, which lists all three
  const oldSource = (params.get('source') ?? '').split(',').filter(Boolean)
  const oneManual = oldSource.some((s) => s !== 'manual' && isManualSource(s))
  useEffect(() => {
    if (!oneManual) return
    setParams((p) => {
      const next = new URLSearchParams(p)
      const codes = (next.get('source') ?? '').split(',').filter(Boolean).map((s) => (isManualSource(s) ? 'manual' : s))
      next.set('source', [...new Set(codes)].join(','))
      return next
    }, { replace: true })
  }, [oneManual, setParams])
  const { view, picked, q: query } = listState
  // A patch, or a function of the address AS IT IS NOW: a change computed from the render's
  // copy could drop another change landing in the same tick.
  type ListPatch = Partial<ListUrlState<RequestView>>
  const setList = (patch: ListPatch | ((now: ListUrlState<RequestView>) => ListPatch), replace = false) =>
    setParams(
      (p) => {
        const now = readListUrl(p, VIEW_KEYS, 'open')
        const change = typeof patch === 'function' ? patch(now) : patch
        return writeListUrl(p, { ...now, ...change }, 'open')
      },
      { replace },
    )
  const setView = (v: RequestView) => setList({ view: v })
  const setPicked = (next: Record<FilterKey, string[]> | ((p: Record<FilterKey, string[]>) => Record<FilterKey, string[]>)) =>
    setList((now) => ({ picked: typeof next === 'function' ? next(now.picked) : next }))
  // Clear filters starts again at the top of the view, every request in it, in the sort it had
  // (legal-request.r.the-intake-list-loads-in-three-reads, LB-1205): the page's scroller goes back
  // to its first row, so the list does not stay wherever the filtered list was scrolled to
  const rootRef = useRef<HTMLDivElement>(null)
  const clearFilters = () => {
    setPicked(NO_FILTERS)
    rootRef.current?.closest('.view')?.scrollTo({ top: 0 })
  }
  // What is typed, and what has been SENT. The search box reads the server, so the two
  // are kept apart and the read waits for a pause in typing — otherwise every keystroke
  // is its own request. Typing replaces the address rather than adding a history entry.
  const [typed, setTyped] = useState(query)
  // The box follows the address when the address moves on its own (Back, Forward, a link),
  // and never when it is only catching up with what was typed here. The address keeps the
  // search trimmed, so `sent` holds the trimmed text too: a space typed after a pause stays in
  // the box (LB-904).
  const sent = useRef(query)
  if (query !== sent.current) {
    sent.current = query
    if (typed.trim() !== query.trim()) setTyped(query)
  }
  const setQuery = (typedNow: string) => {
    const q = typedNow.trim()
    if (q === query) return
    sent.current = q
    setList({ q }, true)
  }
  const [pop, setPop] = useState<{ key: string; anchor: HTMLElement } | null>(null)
  const closePop = () => setPop(null)

  const [form, setForm] = useState(false)

  const people = usePeople()
  const meId = followerId(people.me)
  const appUserIds = useMemo(() => people.users.map((u) => u.id), [people.users])
  const filters = useMemo<RequestFilters>(() => toFilters(view, picked, appUserIds), [view, picked, appUserIds])
  // ONE READ PER BATCH, each a <RequestBatch> of its own: a hook cannot be called in a loop,
  // and each batch has to stay a live query so a refresh after a delete or a status move
  // re-reads every batch on screen, not only the last one. Batches are kept against what
  // was asked, so a new filter never shows the old filter's rows while it loads.
  // A COLUMN'S HEAD SORTS THE LIST ON THE SERVER (asked 2026-11-02, as the prototype's table
  // does): the rows on screen are only the batches read so far, so sorting them here would
  // order a part. No column claims the sort until one is pressed; till then, newest first.
  // The sort lives in the address with the view and filters (LB-898), so ← Intake and a link
  // bring it back; a press adds a history entry, as a filter does.
  const sortParam = params.get('sort')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sort = useMemo(() => readListSort(params, SORT_KEYS), [sortParam])
  const setSort = (s: RequestSort) => setParams((p) => writeListSort(p, s))
  const asked = JSON.stringify([filters, query, sort])
  // ONE STATE, kept against what was asked: the last batch asked for and every batch read.
  // A new view, filter or search starts again at the first batch, with no rows, in the same
  // render — `now` is the state for what is asked NOW, whatever is stored.
  type Batches = { asked: string; at: number; batches: Record<number, BatchRead<RequestRow>> }
  const [store, setStore] = useState<Batches>({ asked, at: 0, batches: {} })
  const now = store.asked === asked ? store : { asked, at: 0, batches: {} }
  const page = now.at
  const fresh = (s: Batches): Batches => (s.asked === asked ? s : { asked, at: 0, batches: {} })
  const loadMore = useCallback(
    () => setStore((s) => ({ ...fresh(s), at: fresh(s).at + 1 })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [asked],
  )
  const onBatch = useCallback(
    (at: number, read: BatchRead<RequestRow>) => setStore((s) => ({ ...fresh(s), batches: { ...fresh(s).batches, [at]: read } })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [asked],
  )
  const list = useMemo(
    () => mergeBatches(Array.from({ length: page + 1 }, (_, i) => now.batches[i]), (r) => r.id),
    [now.batches, page],
  )
  // A NEW SORT, FILTER OR SEARCH KEEPS THE ROWS ON SCREEN until its first batch answers: the
  // table blanking to a spinner for a second on every header click read as the list being
  // lost (asked 2026-11-02). The spinner is only for a list with nothing to show yet.
  const held = useRef<RequestRow[]>([])
  if (!list.loading && !list.failed) held.current = list.rows
  const rows = list.loading && held.current.length > 0 ? held.current : list.rows
  const loading = list.loading && held.current.length === 0
  const signedIn = useSignedInUser()

  // DELETE FROM A ROW (screen.intake-list.row-delete, dec.2026-10-28.delete-is-a-hard-delete).
  // The pending ROW is the dialog's state, not a boolean: the menu that opened it is gone by
  // the time the dialog is answered, so the row has to be held somewhere that outlives it.
  const { deleteRequest, isPending: deleting } = useDeleteRequest()
  const deleteGate = useOneAtATime()
  const refresh = useRefresh()
  const [confirmRow, setConfirmRow] = useState<RequestRow | null>(null)
  // A legal admin, or the person the row is assigned to whatever their level, and nobody else sees it
  // (legal-request.delete.r.only-a-legal-admin-may-delete, dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them);
  // `Legal Intake | Delete Request` refuses everyone else. See RequestPage.
  const mayDelete = (row: RequestRow) => isLegalAdmin(signedIn) || (!!meId && row.assignee_user_id === meId)

  const removeRow = (row: RequestRow) =>
    deleteGate.run(async () => {
      if (deleting) return
      try {
        await deleteRequest({ id: row.id })
        refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
        // no Undo: the delete is permanent
        toast.success(`${row.request_key} is deleted.`)
      } catch (failure) {
        // The automation's sentence: it names the contract that blocks the delete, or says
        // what has already gone when a part-way failure leaves rows irrecoverable.
        toast.error(failureMessage(failure, `${row.request_key} could not be deleted.`))
      }
    })

  // Any change to what is being asked for starts at the first batch again (see `last`).
  // Due is one option (a window, or No due date), and Unassigned and Other people each stand alone among the
  // people: the read's filters only AND, so neither "Overdue or Later" nor "nobody or Grace" can be asked for.
  const narrow = <K extends FilterKey>(key: K, value: string) =>
    setPicked((p) => {
      const on = p[key]
      if (on.includes(value)) return { ...p, [key]: on.filter((x) => x !== value) }
      if (key === 'due') return { ...p, due: [value] }
      if (key === 'assignees' || key === 'submitters') return { ...p, [key]: togglePeople(key, on, value) }
      return { ...p, [key]: [...on, value] }
    })
  // a timer is an external system, which is what an effect is for
  useEffect(() => {
    const t = setTimeout(() => setQuery(typed), SEARCH_PAUSE_MS)
    return () => clearTimeout(t)
  }, [typed])


  const columns: ListColumn<RequestRow>[] = [
    { key: 'id', label: 'Request #', cellClass: 'pb-td-name', render: (r) => <span className="mx-req-id">{r.request_key}</span> },
    { key: 'title', label: 'Request', render: (r) => <span className="pb-row-name">{r.title ?? 'Untitled request'}</span> },
    { key: 'status', label: 'Status', render: (r) => <StatusButton r={r} /> },
    { key: 'assignee', label: 'Assigned to', render: (r) => <AssigneeButton r={r} people={people} /> },
    {
      key: 'submitter',
      label: 'Submitted by',
      render: (r) => {
        const name = personName(people, r.submitter_user_id, r.submitter_name)
        return name ? (
          <span className="mx-dlg">
            <Person name={name} />
            <span className="mx-dlg-n">{name}</span>
          </span>
        ) : (
          // someone filed it, but the people are still being read (LB-571)
          r.submitter_user_id && people.loading ? <RingWords label="Loading…" /> : <span className="rqv-none">—</span>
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
    if (key === 'sources') return sourceLabel(v) || v
    if (key === 'due') return DUE_OPTION_LABEL[v as DueOption] ?? v
    if (v === UNASSIGNED) return 'Unassigned'
    if (v === OTHER_PEOPLE) return 'Other people'
    return people.byId.get(v)?.name ?? v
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
        <button className="mx-dd" type="button" onClick={clearFilters}>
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
          options={VIEWS.map((x) => ({ key: x.k, label: x.label, on: x.k === view, n: <Count filters={toFilters(x.k, picked, appUserIds)} /> }))}
          onToggle={(k) => setView(k as RequestView)}
        />
      )
    const key = pop.key as FilterKey
    const f = FILTER_ORDER.find((x) => x.key === key)
    if (!f) return null
    const on = picked[key]
    // each choice's count is the list as it stands, with this filter set to that one choice
    const countOf = (value: string) => <Count filters={toFilters(view, { ...picked, [key]: [value] }, appUserIds)} />
    const choices: { key: string; label: string; mark?: ReactNode }[] =
      key === 'statuses'
        ? STATUS_CHOICES.map((c) => ({
            ...c,
            mark: <span className="mx-st-mi mx-fpop-st" style={{ color: STATUS_STYLE[c.key].color }} dangerouslySetInnerHTML={{ __html: STATUS_STYLE[c.key].svg }} />,
          }))
        : key === 'sources'
          ? // `form` and `chat` are not choices of their own: they say Manual, and the Manual choice lists all three
            Object.entries(SOURCE_LABEL).filter(([code]) => code === 'manual' || !isManualSource(code)).map(([code, label]) => {
              const ch = channelByKey(code)
              return { key: code, label, mark: ch ? <img className="mx-fpop-av mx-fpop-logo" src={ch.logo} alt="" /> : code === 'manual' ? <ManualMark className="mx-fpop-av" /> : undefined }
            })
          : key === 'due'
            ? DUE_OPTIONS.map((w) => ({ key: w, label: DUE_OPTION_LABEL[w] }))
            : // Unassigned, you first, everyone else, then Other people last (once the app's users are in)
              peopleChoices(key, people.users, meId, !people.loading).map((c) => ({
                key: c.key,
                label: c.label,
                mark:
                  c.kind === 'person' ? (
                    <Face name={people.byId.get(c.key)?.name ?? c.label} className="pb-av mx-fpop-av" />
                  ) : (
                    <span className={`mx-fpop-none mx-fpop-av${c.kind === 'others' ? ' mx-fpop-others' : ''}`} aria-hidden="true" />
                  ),
              }))
    return (
      <FilterPop
        anchor={pop.anchor}
        onClose={closePop}
        label={f.label}
        loading={(key === 'assignees' || key === 'submitters') && people.loading ? 'Loading people…' : undefined}
        options={choices.map((c) => ({ ...c, on: on.includes(c.key), n: countOf(c.key) }))}
        onToggle={(v) => narrow(key, v)}
      />
    )
    return null
  })()

  // The foot of the list: the next batch is asked for as it comes into reach. It shows only
  // while a batch is loading or has failed — the prototype's list has no count line.
  const pager = (
    <>
      {/* ONE BATCH AHEAD: the batch after the last one shown is read now and drawn only when
          the end comes into reach, so a scroll finds it already there rather than waiting
          on the read. It is asked for only when the last batch says there is one. */}
      {Array.from({ length: page + (list.hasMore ? 2 : 1) }, (_, i) => (
        <RequestBatch key={`${asked}:${i}`} at={i} filters={filters} query={query} sort={sort} onRead={onBatch} />
      ))}
      {!list.loading && !list.failed && (
        <ScrollMore
          hasMore={list.hasMore}
          loadingMore={list.loadingMore}
          failed={list.moreFailed}
          onMore={loadMore}
          onRetry={list.retry}
          count={rows.length}
        />
      )}
    </>
  )

  return (
    <div className="pb mx is-list" ref={rootRef}>
      <header className="lib-head pb-head">
        <h1 className="view-title">Intake</h1>
        <div className="mx-head-ctas">
          {/* No Intake settings button beside New Request (LB-440): it opened the routing rules,
              and Part 1 ships with routing switched off */}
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
        // the prototype's own marks on the Intake card (modules-work.js): its column rules,
        // and the columns that step out as the list narrows (clavia.css, "Intake columns v2")
        // the rows held from the last list while a new one loads are drawn faded and take no
        // clicks: they may not match the new sort or filter, so nothing on them can be acted on
        cardClass={`mx-intake mx-iv2${list.loading && !loading ? ' is-stale' : ''}`}
        serverSort={sort}
        onSortChange={(s) => setSort({ key: s.key as RequestSort['key'], dir: s.dir })}
        getId={(r) => r.id}
        columns={columns}
        tabs={[]}
        // a laptop's width with the rail open (1469px) ran the last columns past the card's edge:
        // the number and people columns give way too, to an ellipsis, before the table scrolls; never
        // below the widest status pill ("Out for signature"), which would run over Assigned to (LB-358)
        shrinkTo={130}
        cols="minmax(76px, 1fr) minmax(190px, 2.2fr) minmax(116px, 1fr) minmax(92px, 1fr) minmax(116px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr) minmax(80px, 1fr) 28px"
        searchPlaceholder="Search intake"
        onQuery={setTyped}
        searchValue={typed}
        searchText={(r) => `${r.request_key} ${r.title ?? ''}`}
        rowHref={(r) => `/intake/${r.request_key}`}
        rowState={{ from }}
        loading={loading}
        errorLabel={list.failed ? 'Intake could not be loaded. Try again in a moment.' : undefined}
        // EMPTY (LB-185). A filter that leaves nothing is not an empty view: saying "everything
        // the business asked for is done" there would report the filter as the state of the
        // work. It says what narrowed the list and offers the way back instead.
        emptyIcon={activeFilters > 0 ? 'search' : view === 'unassigned' ? 'people' : 'inbox'}
        emptyTitle={
          activeFilters > 0
            ? 'No requests match these filters'
            : !meId && !people.me.loading && (view === 'mine' || view === 'following')
              ? 'You are not signed in'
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
          // you are. A session that names nobody narrows both views to nothing in
          // `requestWhere` — but "Nothing is with you right now" would report that as an
          // empty workload rather than as an unknown person.
          !meId && !people.me.loading && (view === 'mine' || view === 'following')
            ? 'Sign in to see what is assigned to you and what you follow.'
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
          { label: 'Open', icon: 'files', onSelect: () => navigate(`/intake/${r.request_key}`, { state: { from } }) },
          // NO FOLLOW (LB-90). Following is being a stakeholder, so Add a stakeholder on the
          // request's Deal Team tab is the Follow control (pm:answers.md:89).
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
          // in a list-row menu.
          // NO MARK AS COMPLETED (2026-11-14). A fully signed request moves itself to Signed
          // (legal-request.r.a-fully-signed-request-moves-itself), so the row no longer offers it.
          // DELETE. Last, separated and marked danger, so it is not adjacent to Open in a
          // menu where the rows are one click apart. It only opens the dialog.
          ...(mayDelete(r)
            ? [{ label: 'Delete', icon: 'trash' as const, danger: true, separator: true, onSelect: (row: RequestRow) => setConfirmRow(row) }]
            : []),
        ]}
      />
      {filterPop}
      {form && <RequestForm onClose={() => setForm(false)} />}

      {/* Same question as the request page's (legal-request.delete.t.row-item): the prototype's
          title and sentence, named for this row's request and the person who asked. */}
      {confirmRow && (
        <ClaviaConfirm
          title={requestDeleteTitle(confirmRow.request_key)}
          lead={requestDeleteLead(confirmRow.title, personName(people, confirmRow.submitter_user_id, confirmRow.submitter_name))}
          action="Delete"
          disabled={deleting || deleteGate.busy}
          onConfirm={() => void removeRow(confirmRow)}
          onClose={() => setConfirmRow(null)}
        />
      )}
    </div>
  )
}

/** One batch of the list, read and handed up; it draws nothing. */
function RequestBatch({
  at,
  filters,
  query,
  sort,
  onRead,
}: {
  at: number
  filters: RequestFilters
  query: string
  sort: RequestSort | null
  onRead: (at: number, read: BatchRead<RequestRow>) => void
}) {
  const { data, loading, error, hasMore, total, refetch } = useRequestsPage({ filters, page: at, query, sort })
  useEffect(() => onRead(at, { rows: data, loading, error, hasMore, total, refetch }), [at, data, loading, error, hasMore, total, refetch, onRead])
  return null
}
