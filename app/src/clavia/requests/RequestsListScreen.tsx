import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRequestStore } from '@/clavia/data/requestStore'
import { STATUS_LABEL, type Request, type RequestStatus } from '@/clavia/data/requests'
import SharedTable, { type TableColumn } from '@/clavia/shared/SharedTable'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

const ME = 'Roger Bennett'

const STATUS_VARIANT: Record<RequestStatus, 'secondary' | 'default' | 'warning' | 'success'> = {
  new: 'secondary',
  progress: 'default',
  waiting: 'warning',
  done: 'success',
}

function StatusSelect({ request }: { request: Request }) {
  const setStatus = useRequestStore((s) => s.setStatus)
  return (
    <Select value={request.status} onValueChange={(v) => setStatus(request.id, v as RequestStatus)}>
      <SelectTrigger
        size="sm"
        className="h-7 border-none bg-transparent px-1.5 shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <Badge variant={STATUS_VARIANT[request.status]}>{STATUS_LABEL[request.status]}</Badge>
      </SelectTrigger>
      <SelectContent onClick={(e) => e.stopPropagation()}>
        {Object.entries(STATUS_LABEL).map(([k, label]) => (
          <SelectItem key={k} value={k}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function RequestsListScreen() {
  const requests = useRequestStore((s) => s.requests)
  const navigate = useNavigate()
  const [tab, setTab] = useState<'open' | 'unassigned' | 'mine'>('open')

  const filtered = useMemo(() => {
    if (tab === 'open') return requests.filter((r) => r.status !== 'done')
    if (tab === 'unassigned') return requests.filter((r) => !r.attorney && r.status !== 'done')
    return requests.filter((r) => r.attorney === ME)
  }, [requests, tab])

  const columns: TableColumn<Request>[] = [
    { key: 'id', label: 'Request #', render: (r) => <span className="font-mono text-xs text-[var(--cv-text-soft)]">{r.id}</span>, sortValue: (r) => r.id },
    { key: 'title', label: 'Request', render: (r) => <span className="font-medium">{r.title}</span>, sortValue: (r) => r.title },
    { key: 'counterparty', label: 'Counterparty/Requester', render: (r) => r.counterparty ?? r.requester, sortValue: (r) => r.counterparty ?? r.requester },
    { key: 'type', label: 'Type', render: (r) => r.type, sortValue: (r) => r.type },
    { key: 'requester', label: 'Submitter', render: (r) => r.requester, sortValue: (r) => r.requester },
    { key: 'attorney', label: 'Attorney', render: (r) => r.attorney ?? <span className="text-[var(--cv-text-soft)]">Unassigned</span>, sortValue: (r) => r.attorney ?? '' },
    { key: 'status', label: 'Status', render: (r) => <StatusSelect request={r} /> },
    {
      key: 'due',
      label: 'Due',
      render: (r) => new Date(r.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
      sortValue: (r) => r.due,
    },
  ]

  return (
    <div className="px-8 py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="cv-serif text-xl text-[var(--cv-text)]">Requests</h1>
        <Button onClick={() => navigate('/requests/new')}>
          <Plus size={14} /> New Request
        </Button>
      </div>

      <div className="mb-3 flex gap-1">
        {([
          ['open', 'Open'],
          ['unassigned', 'Unassigned'],
          ['mine', 'Assigned to Me'],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-md px-3 py-1.5 text-[13px] ${
              tab === k ? 'bg-[var(--cv-panel)] font-medium text-[var(--cv-text)]' : 'text-[var(--cv-text-soft)] hover:bg-[var(--cv-panel)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <SharedTable
        items={filtered}
        columns={columns}
        getId={(r) => r.id}
        rowHref={(r) => `/requests/${r.id}`}
        searchText={(r) => [r.title, r.counterparty, r.requester, r.type].filter(Boolean).join(' ') as string}
        defaultSort="due"
        emptyLabel="No requests here."
      />
    </div>
  )
}
