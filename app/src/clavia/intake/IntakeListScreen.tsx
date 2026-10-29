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
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import {
  REQUESTS_PAGE_SIZE,
  REQUEST_TYPE_LABEL,
  SOURCE_LABEL,
  TEAM_LABEL,
  labelOf,
  memberName,
  useMemberIndex,
  useRequestsPage,
  type RequestFilters,
  type RequestRow,
  type RequestView,
} from '@/data'
import { NavIcon } from '@/clavia/icons'
import { ListTable, type ListColumn } from '@/clavia/shared/ListPage'
import { useChatStore } from '@/clavia/chat/chatStore'
import RequestForm from '@/clavia/intake/RequestForm'
import {
  AssigneeButton,
  Due,
  Person,
  Source,
  StatusButton,
  isOpen,
  useStatusMove,
} from '@/clavia/intake/common'

const VIEWS: { k: RequestView; label: string }[] = [
  { k: 'open', label: 'Open' },
  { k: 'unassigned', label: 'Unassigned' },
  { k: 'mine', label: 'Assigned to Me' },
  { k: 'following', label: 'Following' },
  { k: 'all', label: 'All' },
]

/** The filters, each a closed set the OBJECT declares — not a set read off the page. */
type FilterKey = 'types' | 'sources' | 'assignees' | 'submitters'
const CODE_FILTERS: { key: 'types' | 'sources'; label: string; options: Record<string, string> }[] = [
  { key: 'types', label: 'Type', options: REQUEST_TYPE_LABEL },
  { key: 'sources', label: 'Source', options: SOURCE_LABEL },
]

const Chev = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)
const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
)

/** A dropdown of choices that stays open while you tick (the reference's mxFilterPop / mxViewPop). */
function Pop({ anchor, onClose, children, right }: { anchor: HTMLElement; onClose: () => void; children: React.ReactNode; right?: boolean }) {
  const r = anchor.getBoundingClientRect()
  useEffect(() => {
    const close = () => onClose()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const t = setTimeout(() => document.addEventListener('click', close))
    document.addEventListener('keydown', esc)
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', esc)
    }
  }, [onClose])
  return createPortal(
    <div className="cv-app menu opening" role="menu" style={{ position: 'fixed', top: r.bottom + 6, ...(right ? { right: innerWidth - r.right, width: 300 } : { left: r.left, minWidth: 200 }) }} onClick={(e) => e.stopPropagation()}>
      {children}
    </div>,
    document.body,
  )
}

/** How long the search box waits after the last keystroke before it reads. */
const SEARCH_PAUSE_MS = 300

const shortDate = (epoch?: number) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? new Date(epoch).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
    : '—'

export default function IntakeListScreen() {
  const navigate = useNavigate()
  const [view, setView] = useState<RequestView>('open')
  const [picked, setPicked] = useState<Record<FilterKey, string[]>>({
    types: [],
    sources: [],
    assignees: [],
    submitters: [],
  })
  const [page, setPage] = useState(0)
  // What is typed, and what has been SENT. The search box reads the server, so the two
  // are kept apart and the read waits for a pause in typing — otherwise every keystroke
  // is its own request.
  const [typed, setTyped] = useState('')
  const [query, setQuery] = useState('')
  const [pop, setPop] = useState<{ key: string; anchor: HTMLElement } | null>(null)
  const closePop = () => setPop(null)

  const requestThread = useChatStore((s) => s.requestThread)
  const [form, setForm] = useState(false)

  const index = useMemberIndex()
  const filters = useMemo<RequestFilters>(
    () => ({
      view,
      types: picked.types,
      sources: picked.sources,
      assignees: picked.assignees,
      submitters: picked.submitters,
      meId: index.current?.id,
    }),
    [view, picked, index.current?.id],
  )
  const { data, loading, error, hasMore } = useRequestsPage({ filters, page, query })
  const rows = data ?? []
  const { move } = useStatusMove(index)

  // Any change to what is being asked for starts at the first page again — otherwise a
  // narrower filter can land the list on a page that no longer exists.
  const narrow = <K extends FilterKey>(key: K, value: string) =>
    setPicked((p) => {
      const on = p[key]
      return { ...p, [key]: on.includes(value) ? on.filter((x) => x !== value) : [...on, value] }
    })
  useEffect(() => setPage(0), [view, picked, query])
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
    { key: 'type', label: 'Type', render: (r) => <span>{labelOf(REQUEST_TYPE_LABEL, r.type) || '—'}</span> },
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
    { key: 'due', label: 'Due date', render: (r) => <Due due={r.due} done={!isOpen(r)} /> },
    { key: 'source', label: 'Source', render: (r) => <Source r={r} /> },
  ]

  const activeFilters = (Object.keys(picked) as FilterKey[]).reduce((n, k) => n + picked[k].length, 0)
  const toolbar = (
    <div className="mx-drops">
      <button className="mx-dd is-view" type="button" aria-haspopup="menu" aria-expanded={pop?.key === 'view'} onClick={(e) => (e.stopPropagation(), setPop({ key: 'view', anchor: e.currentTarget }))}>
        {VIEWS.find((v) => v.k === view)!.label}
        <span className="mx-dd-c">
          <Chev />
        </span>
      </button>
      <span className="mx-drops-sep" />
      {CODE_FILTERS.map((f) => (
        <button key={f.key} className={`mx-dd${picked[f.key].length ? ' is-on' : ''}`} type="button" aria-haspopup="true" aria-expanded={pop?.key === f.key} onClick={(e) => (e.stopPropagation(), setPop({ key: f.key, anchor: e.currentTarget }))}>
          {f.label}
          {picked[f.key].length > 0 && <span className="mx-dd-n">{picked[f.key].length}</span>}
          <span className="mx-dd-c">
            <Chev />
          </span>
        </button>
      ))}
      {(['assignees', 'submitters'] as const).map((k) => (
        <button key={k} className={`mx-dd${picked[k].length ? ' is-on' : ''}`} type="button" aria-haspopup="true" aria-expanded={pop?.key === k} onClick={(e) => (e.stopPropagation(), setPop({ key: k, anchor: e.currentTarget }))}>
          {k === 'assignees' ? 'Assigned to' : 'Submitted by'}
          {picked[k].length > 0 && <span className="mx-dd-n">{picked[k].length}</span>}
          <span className="mx-dd-c">
            <Chev />
          </span>
        </button>
      ))}
      {activeFilters > 0 && (
        <button className="mx-dd" type="button" onClick={() => setPicked({ types: [], sources: [], assignees: [], submitters: [] })}>
          Clear filters
        </button>
      )}
    </div>
  )

  const filterPop = (() => {
    if (!pop) return null
    if (pop.key === 'new')
      return (
        <Pop anchor={pop.anchor} onClose={closePop} right>
          {[
            { k: 'ai', n: 'Submit with AI', d: 'Say what you need in your own words, and Clavia fills in the request.', run: () => navigate(`/chat/${requestThread()}`) },
            { k: 'form', n: 'Fill in a form', d: 'Answer a few short questions about the work and the deal.', run: () => setForm(true) },
          ].map((w) => (
            <button key={w.k} className="menu-item pb-way" type="button" onClick={() => (closePop(), w.run())}>
              <span className="menu-label">
                <b>{w.n}</b>
                <span className="pb-way-d" style={{ display: 'block', fontSize: 12, color: 'var(--text-faint)', whiteSpace: 'normal' }}>
                  {w.d}
                </span>
              </span>
            </button>
          ))}
        </Pop>
      )
    if (pop.key === 'view')
      return (
        <Pop anchor={pop.anchor} onClose={closePop}>
          {VIEWS.map((x) => (
            <button key={x.k} className="menu-item" type="button" role="menuitemradio" aria-checked={x.k === view} onClick={() => (setView(x.k), closePop())}>
              <span className="menu-label">{x.label}</span>
              {x.k === view && (
                <span className="menu-tick">
                  <Tick />
                </span>
              )}
            </button>
          ))}
        </Pop>
      )
    const codeFilter = CODE_FILTERS.find((f) => f.key === pop.key)
    if (codeFilter) {
      const on = picked[codeFilter.key]
      return (
        <Pop anchor={pop.anchor} onClose={closePop}>
          {Object.entries(codeFilter.options).map(([code, label]) => (
            <button key={code} className="menu-item" type="button" role="menuitemcheckbox" aria-checked={on.includes(code)} onClick={() => narrow(codeFilter.key, code)}>
              <span className="menu-label">{label}</span>
              {on.includes(code) && (
                <span className="menu-tick">
                  <Tick />
                </span>
              )}
            </button>
          ))}
        </Pop>
      )
    }
    if (pop.key === 'assignees' || pop.key === 'submitters') {
      const key = pop.key
      const people = key === 'assignees' ? legal : business
      const on = picked[key]
      if (index.loading) {
        return (
          <Pop anchor={pop.anchor} onClose={closePop}>
            <span className="menu-item">
              <span className="menu-label">Loading people…</span>
            </span>
          </Pop>
        )
      }
      if (people.length === 0) {
        return (
          <Pop anchor={pop.anchor} onClose={closePop}>
            <span className="menu-item">
              <span className="menu-label">Nobody to choose from yet.</span>
            </span>
          </Pop>
        )
      }
      return (
        <Pop anchor={pop.anchor} onClose={closePop}>
          {people.map((m) => (
            <button key={m.id} className="menu-item" type="button" role="menuitemcheckbox" aria-checked={on.includes(m.id)} onClick={() => narrow(key, m.id)}>
              <span className="menu-label">
                {m.full_name ?? m.member_key}
                {m.team && <span className="opacity-60"> · {labelOf(TEAM_LABEL, m.team)}</span>}
              </span>
              {on.includes(m.id) && (
                <span className="menu-tick">
                  <Tick />
                </span>
              )}
            </button>
          ))}
        </Pop>
      )
    }
    return null
  })()

  const first = page * REQUESTS_PAGE_SIZE
  const pager =
    rows.length > 0 || page > 0 ? (
      <div className="flex items-center justify-end gap-3 px-4 py-2.5">
        <span className="mx-created">{rows.length === 0 ? '0' : `${first + 1}–${first + rows.length}`}</span>
        <button className="pb-btn" type="button" disabled={page === 0 || loading} onClick={() => setPage((p) => Math.max(0, p - 1))}>
          Previous
        </button>
        <button className="pb-btn" type="button" disabled={!hasMore || loading} onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>
    ) : null

  return (
    <div className="pb mx is-list">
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
        cols="minmax(76px, 1fr) minmax(190px, 2.2fr) minmax(100px, 1fr) minmax(116px, 1fr) minmax(92px, 1fr) minmax(116px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr) minmax(80px, 1fr) 28px"
        searchPlaceholder="Search intake"
        onQuery={setTyped}
        searchText={(r) => `${r.request_key} ${r.title ?? ''}`}
        rowHref={(r) => `/intake/${r.request_key}`}
        loading={loading}
        errorLabel={error ? 'Intake could not be loaded. Try again in a moment.' : undefined}
        emptyLabel={
          // The two personal views cannot say anything about "you" when we do not know who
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
          { label: 'Open', onSelect: () => navigate(`/intake/${r.request_key}`) },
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
            ? [{ label: 'Mark as Completed', onSelect: () => void move(r, 'done') }]
            : []),
        ]}
      />
      {filterPop}
      {form && <RequestForm onClose={() => setForm(false)} />}
    </div>
  )
}
