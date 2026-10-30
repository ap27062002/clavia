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
  useSoftDeleteRequest,
  useRefresh,
  failureMessage,
  ENTITY,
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
  StatusButton,
  DueButton,
  isOpen,
  useFollow,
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
    // EDITABLE (LB-136), like Status and Assigned to beside it. It was the one field on this
    // row that had to be changed by opening the request, and it is the one most often re-planned.
    { key: 'due', label: 'Due date', render: (r) => <DueButton r={r} done={!isOpen(r)} /> },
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
          options={VIEWS.map((x) => ({ key: x.k, label: x.label, on: x.k === view }))}
          onToggle={(k) => setView(k as RequestView)}
        />
      )
    const codeFilter = CODE_FILTERS.find((f) => f.key === pop.key)
    if (codeFilter) {
      const on = picked[codeFilter.key]
      return (
        <FilterPop
          anchor={pop.anchor}
          onClose={closePop}
          label={codeFilter.label}
          options={Object.entries(codeFilter.options).map(([code, label]) => ({ key: code, label, on: on.includes(code) }))}
          onToggle={(code) => narrow(codeFilter.key, code)}
        />
      )
    }
    if (pop.key === 'assignees' || pop.key === 'submitters') {
      const key = pop.key
      const people = key === 'assignees' ? legal : business
      const on = picked[key]
      return (
        <FilterPop
          anchor={pop.anchor}
          onClose={closePop}
          label={key === 'assignees' ? 'Assigned to' : 'Submitted by'}
          note={index.loading ? 'Loading people…' : people.length === 0 ? 'Nobody to choose from yet.' : undefined}
          options={people.map((m) => {
            const n = m.full_name ?? m.member_key
            return {
              key: m.id,
              label: m.team ? `${n} · ${labelOf(TEAM_LABEL, m.team)}` : n,
              on: on.includes(m.id),
              mark: <Face name={n} className="pb-av mx-fpop-av" />,
            }
          })}
          onToggle={(id) => narrow(key, id)}
        />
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
          // FOLLOW (screen.intake-list.row-follow): the request page's own toggle, so the row and
          // the page write the same followers list. Not offered to someone with no id to record.
          ...(follow.canFollow
            ? [
                {
                  label: follow.following(r) ? 'Unfollow' : 'Follow',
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
            ? [{ label: 'Mark as Completed', onSelect: () => void move(r, 'done') }]
            : []),
          // DELETE. Last, separated and marked danger, so it is not adjacent to Open in a
          // menu where the rows are one click apart. It only opens the dialog.
          ...(mayDelete
            ? [{ label: 'Delete Request', danger: true, separator: true, onSelect: (row: RequestRow) => setConfirmRow(row) }]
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
