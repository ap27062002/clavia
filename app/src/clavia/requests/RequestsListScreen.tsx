// Contracts: the module the reference once called Requests (its ids and routes
// keep the old name). What the business has asked legal for, one row each.
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRequestStore } from '@/clavia/data/requestStore'
import { STATUS_LABEL, type Request, type RequestStatus } from '@/clavia/data/requests'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { ModuleStatus, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import type { StatusMark } from '@/clavia/icons'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const STATUS_LOOK: Record<RequestStatus, { color: string; mark: StatusMark }> = {
  new: { color: '#9A968E', mark: 'ring' },
  progress: { color: '#C28A1E', mark: 'half' },
  waiting: { color: '#7C8AA0', mark: 'paused' },
  done: { color: '#3A8457', mark: 'done' },
  cancelled: { color: '#B5B0A7', mark: 'dash' },
}

const STATUSES = Object.keys(STATUS_LABEL) as RequestStatus[]

/** REQ-149: the reference's number for a contract (the store keeps RQ-149). */
const reqNo = (r: Request) => r.id.replace(/^RQ-/, 'REQ-')

const isLate = (r: Request) => r.status !== 'done' && r.status !== 'cancelled' && new Date(r.due) < new Date()

function StatusMenu({ request }: { request: Request }) {
  const setStatus = useRequestStore((s) => s.setStatus)
  const look = STATUS_LOOK[request.status]
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className="contents" aria-label="Change Status" onClick={(e) => e.stopPropagation()}>
          <ModuleStatus label={STATUS_LABEL[request.status]} color={look.color} mark={look.mark} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
        {STATUSES.map((k) => (
          <DropdownMenuItem key={k} onSelect={() => setStatus(request.id, k)}>
            {STATUS_LABEL[k]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const columns: ListColumn<Request>[] = [
  {
    key: 'title',
    label: 'Contract',
    cellClass: 'pb-td-name',
    render: (r) => (
      <>
        <span className="mx-req-id">{reqNo(r)}</span>
        <span className="pb-row-name">{r.title}</span>
      </>
    ),
  },
  { key: 'type', label: 'Type', render: (r) => r.type },
  { key: 'requester', label: 'Requester', cellClass: 'pb-td-owner', render: (r) => <OwnerCell name={r.requester} /> },
  { key: 'status', label: 'Status', render: (r) => <StatusMenu request={r} /> },
  { key: 'due', label: 'Due', render: (r) => <span className={`mx-due${isLate(r) ? ' is-late' : ''}`}>{fmtDay(r.due)}</span> },
]

const statusTab = (k: RequestStatus): ListTab<Request> => ({ key: k, label: STATUS_LABEL[k], match: (r) => r.status === k })
const tabs = STATUSES.map(statusTab)

export default function RequestsListScreen() {
  const requests = useRequestStore((s) => s.requests)
  const navigate = useNavigate()
  // most recently touched first, as the reference lists them (no column is marked)
  const byUpdated = useMemo(() => [...requests].sort((a, b) => b.updated.localeCompare(a.updated)), [requests])

  return (
    <ListPage
      module
      title="Contracts"
      newLabel="New Contract"
      onNew={() => navigate('/requests/new')}
      items={byUpdated}
      getId={(r) => r.id}
      columns={columns}
      tabs={tabs}
      cols="minmax(240px, 2.2fr) minmax(104px, 1fr) minmax(140px, 1fr) minmax(112px, 1fr) minmax(76px, 1fr) 32px"
      searchPlaceholder="Search contracts"
      searchText={(r) => [reqNo(r), r.title, r.counterparty, r.requester, r.type].filter(Boolean).join(' ')}
      rowHref={(r) => `/requests/${r.id}`}
      emptyLabel="No contracts here."
      rowMenu={() => [{ label: 'Open', onSelect: (row) => navigate(`/requests/${row.id}`) }]}
    />
  )
}
