// Intake (the reference's intakeView, INTAKE_FX.columns v2): what the business
// asks legal for, one row each. A view says which slice you are looking at —
// Open and its slices, then All — and the filters narrow it by status, who
// has it, who asked, where it came from and when it is due.
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { INTAKE_STATUS, type IntakeRequest } from '@/clavia/data/intake'
import { useIntakeStore } from '@/clavia/data/intakeStore'
import { NavIcon } from '@/clavia/icons'
import { CURRENT_USER } from '@/clavia/shared/Face'
import { ListTable, type ListColumn } from '@/clavia/shared/ListPage'
import { useChatStore } from '@/clavia/chat/chatStore'
import RequestForm from '@/clavia/intake/RequestForm'
import { AssigneeButton, Due, Person, Source, StatusButton, daysFrom, isOpen, sourceName } from '@/clavia/intake/common'

const VIEWS: { k: string; label: string; in: (r: IntakeRequest) => boolean }[] = [
  { k: 'open', label: 'Open', in: isOpen },
  { k: 'unassigned', label: 'Unassigned', in: (r) => isOpen(r) && !r.attorney },
  { k: 'mine', label: 'Assigned to Me', in: (r) => isOpen(r) && r.attorney === CURRENT_USER },
  { k: 'following', label: 'Following', in: (r) => isOpen(r) && !!r.followed && r.attorney !== CURRENT_USER },
  { k: 'all', label: 'All', in: () => true },
]

const dueBucket = (r: IntakeRequest) => {
  const d = daysFrom(r.due)
  return d < 0 ? 'Overdue' : d === 0 ? 'Today' : d <= 7 ? 'This week' : 'Later'
}
const FILTERS: { key: string; label: string; of: (r: IntakeRequest) => string; order?: string[] }[] = [
  { key: 'status', label: 'Status', of: (r) => INTAKE_STATUS[r.status].label, order: Object.values(INTAKE_STATUS).map((s) => s.label) },
  { key: 'attorney', label: 'Assigned to', of: (r) => r.attorney ?? 'Unassigned' },
  { key: 'submitter', label: 'Submitted by', of: (r) => r.submitter },
  { key: 'source', label: 'Source', of: sourceName },
  { key: 'due', label: 'Due', of: dueBucket, order: ['Overdue', 'Today', 'This week', 'Later'] },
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

export default function IntakeListScreen() {
  const requests = useIntakeStore((s) => s.requests)
  const update = useIntakeStore((s) => s.update)
  const log = useIntakeStore((s) => s.log)
  const remove = useIntakeStore((s) => s.remove)
  const add = useIntakeStore((s) => s.add)
  const navigate = useNavigate()
  const [view, setView] = useState('open')
  const [picked, setPicked] = useState<Record<string, string[]>>({})
  const [pop, setPop] = useState<{ key: string; anchor: HTMLElement } | null>(null)
  const closePop = () => setPop(null)

  const requestThread = useChatStore((s) => s.requestThread)
  const [form, setForm] = useState(false)

  const v = VIEWS.find((x) => x.k === view)!
  const where = useMemo(
    () => (r: IntakeRequest) => v.in(r) && FILTERS.every((f) => !picked[f.key]?.length || picked[f.key]!.includes(f.of(r))),
    [v, picked],
  )
  // as they came in, newest first: by number
  const items = useMemo(() => [...requests].sort((a, b) => (Number(b.id.split('-')[1]) || 0) - (Number(a.id.split('-')[1]) || 0)), [requests])

  const columns: ListColumn<IntakeRequest>[] = [
    { key: 'id', label: 'Request #', cellClass: 'pb-td-name', render: (r) => <span className="mx-req-id">{r.id}</span>, sortValue: (r) => r.id },
    { key: 'title', label: 'Request', render: (r) => <span className="pb-row-name">{r.title}</span>, sortValue: (r) => r.title.toLowerCase() },
    { key: 'status', label: 'Status', render: (r) => <StatusButton r={r} />, sortValue: (r) => Object.keys(INTAKE_STATUS).indexOf(r.status) },
    { key: 'attorney', label: 'Assigned to', render: (r) => <AssigneeButton r={r} />, sortValue: (r) => r.attorney ?? '~' },
    {
      key: 'submitter',
      label: 'Submitted by',
      render: (r) => (
        <span className="mx-dlg">
          <Person name={r.submitter} />
          {r.submitter}
        </span>
      ),
      sortValue: (r) => r.submitter,
    },
    { key: 'created', label: 'Created on', render: (r) => <span className="mx-created">{new Date(r.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>, sortValue: (r) => r.created },
    { key: 'due', label: 'Due date', render: (r) => <Due iso={r.due} done={!isOpen(r)} />, sortValue: (r) => r.due },
    { key: 'source', label: 'Source', render: (r) => <Source r={r} />, sortValue: sourceName },
  ]

  const toolbar = (
    <div className="mx-drops">
      <button className={`mx-dd is-view`} type="button" aria-haspopup="menu" aria-expanded={pop?.key === 'view'} onClick={(e) => (e.stopPropagation(), setPop({ key: 'view', anchor: e.currentTarget }))}>
        {v.label}
        <span className="mx-dd-n">{requests.filter(v.in).length}</span>
        <span className="mx-dd-c">
          <Chev />
        </span>
      </button>
      <span className="mx-drops-sep" />
      {FILTERS.map((f) => {
        const n = picked[f.key]?.length ?? 0
        return (
          <button key={f.key} className={`mx-dd${n ? ' is-on' : ''}`} type="button" aria-haspopup="true" aria-expanded={pop?.key === f.key} onClick={(e) => (e.stopPropagation(), setPop({ key: f.key, anchor: e.currentTarget }))}>
            {f.label}
            {n > 0 && <span className="mx-dd-n">{n}</span>}
            <span className="mx-dd-c">
              <Chev />
            </span>
          </button>
        )
      })}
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
              <kbd className="menu-key">{requests.filter(x.in).length}</kbd>
              {x.k === view && (
                <span className="menu-tick">
                  <Tick />
                </span>
              )}
            </button>
          ))}
        </Pop>
      )
    const f = FILTERS.find((x) => x.key === pop.key)!
    const values = [...new Set(requests.filter(v.in).map(f.of))].sort((a, b) => (f.order ? f.order.indexOf(a) - f.order.indexOf(b) : a.localeCompare(b)))
    const on = picked[f.key] ?? []
    return (
      <Pop anchor={pop.anchor} onClose={closePop}>
        {values.map((val) => (
          <button
            key={val}
            className="menu-item"
            type="button"
            role="menuitemcheckbox"
            aria-checked={on.includes(val)}
            onClick={() => setPicked((p) => ({ ...p, [f.key]: on.includes(val) ? on.filter((x) => x !== val) : [...on, val] }))}
          >
            <span className="menu-label">{val}</span>
            {on.includes(val) && (
              <span className="menu-tick">
                <Tick />
              </span>
            )}
          </button>
        ))}
        {on.length > 0 && (
          <>
            <div className="menu-rule" />
            <button className="menu-item" type="button" onClick={() => setPicked((p) => ({ ...p, [f.key]: [] }))}>
              <span className="menu-label">Clear</span>
            </button>
          </>
        )}
      </Pop>
    )
  })()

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
        items={items}
        where={where}
        toolbar={toolbar}
        getId={(r) => r.id}
        columns={columns}
        tabs={[]}
        cols="minmax(76px, 1fr) minmax(190px, 2.2fr) minmax(116px, 1fr) minmax(92px, 1fr) minmax(116px, 1fr) minmax(150px, 1fr) minmax(76px, 1fr) minmax(118px, 1fr) minmax(80px, 1fr) 28px"
        searchPlaceholder="Search intake"
        searchText={(r) => [r.id, r.title, r.counterparty, r.submitter, r.attorney, r.type, r.detail].filter(Boolean).join(' ')}
        rowHref={(r) => `/intake/${r.id}`}
        emptyLabel="No open requests. Everything the business asked for is done."
        rowMenu={(r) => [
          { label: 'Open', onSelect: () => navigate(`/intake/${r.id}`) },
          ...(r.attorney !== CURRENT_USER
            ? [{ label: r.followed ? 'Unfollow' : 'Follow', onSelect: () => (update(r.id, (x) => void (x.followed = !x.followed)), toast(r.followed ? `Stopped following ${r.id}` : `Following ${r.id}`)) }]
            : []),
          {
            label: 'Mark as Completed',
            onSelect: () => {
              const was = r.status
              update(r.id, (x) => void (x.status = 'done'))
              log(r.id, { ev: 'status', what: 'moved this to Completed' })
              toast(`${r.id} is completed`, { action: { label: 'Undo', onClick: () => update(r.id, (x) => void (x.status = was)) } })
            },
          },
          { label: 'Delete', danger: true, separator: true, onSelect: () => (remove(r.id), toast(`Deleted “${r.title}”`, { action: { label: 'Undo', onClick: () => add(r) } })) },
        ]}
      />
      {filterPop}
      {form && <RequestForm onClose={() => setForm(false)} />}
    </div>
  )
}
