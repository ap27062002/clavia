// Contracts: the module the reference once called Requests (its ids and routes
// keep the old name). What the business has asked legal for, one row each — read live
// from OBJ_lb_contract (LB-40), by (status, updated_at).
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CONTRACT_STATUSES,
  CONTRACT_STATUS_LABEL,
  CONTRACT_TYPE_LABEL,
  labelOf,
  personName,
  useContracts,
  useCounterparties,
  usePeople,
  type ContractRow,
  type ContractStatus,
} from '@/data'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { ModuleStatus, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import type { StatusMark } from '@/clavia/icons'
import { RingWords } from '@/clavia/shared/Ring'

const STATUS_LOOK: Record<ContractStatus, { color: string; mark: StatusMark }> = {
  new: { color: '#9A968E', mark: 'ring' },
  progress: { color: '#C28A1E', mark: 'half' },
  waiting: { color: '#7C8AA0', mark: 'paused' },
  done: { color: '#3A8457', mark: 'done' },
  cancelled: { color: '#B5B0A7', mark: 'dash' },
}

/** A contract as the list shows it: the row, with its people and counterparty named. */
type ContractItem = ContractRow & { requesterName: string; counterpartyName: string }

const isLate = (c: ContractRow) =>
  c.status !== 'done' && c.status !== 'cancelled' && typeof c.due === 'number' && c.due < Date.now()

const iso = (epoch: number | undefined) => (typeof epoch === 'number' ? new Date(epoch).toISOString() : '')

// The status is shown, not changed, here: no automation changes a contract's status yet,
// and a direct write would leave no history row (an open PM question, LB-40).
function StatusCell({ contract }: { contract: ContractRow }) {
  const status = contract.status ?? 'new'
  const look = STATUS_LOOK[status] ?? STATUS_LOOK.new
  return <ModuleStatus label={CONTRACT_STATUS_LABEL[status] ?? status} color={look.color} mark={look.mark} />
}

const columns: ListColumn<ContractItem>[] = [
  {
    key: 'title',
    label: 'Contract',
    cellClass: 'pb-td-name',
    render: (c) => (
      <>
        <span className="mx-req-id">{c.contract_key}</span>
        <span className="pb-row-name">{c.title || 'Untitled contract'}</span>
      </>
    ),
  },
  { key: 'type', label: 'Type', render: (c) => labelOf(CONTRACT_TYPE_LABEL, c.type) },
  {
    key: 'requester',
    label: 'Requester',
    cellClass: 'pb-td-owner',
    render: (c) => (c.requesterName ? <OwnerCell name={c.requesterName} /> : '—'),
  },
  { key: 'status', label: 'Status', render: (c) => <StatusCell contract={c} /> },
  {
    key: 'due',
    label: 'Due',
    render: (c) =>
      c.due ? <span className={`mx-due${isLate(c) ? ' is-late' : ''}`}>{fmtDay(iso(c.due))}</span> : '—',
  },
]

const statusTab = (k: ContractStatus): ListTab<ContractItem> => ({
  key: k,
  label: CONTRACT_STATUS_LABEL[k],
  match: (c) => c.status === k,
})
const tabs = CONTRACT_STATUSES.map(statusTab)

export default function RequestsListScreen() {
  const { contracts, loading, error } = useContracts()
  const people = usePeople()
  const { data: counterparties } = useCounterparties()
  const navigate = useNavigate()

  const items = useMemo<ContractItem[]>(() => {
    const cpName = new Map((counterparties ?? []).map((c) => [c.id, c.name ?? c.counterparty_key]))
    return contracts.map((c) => ({
      ...c,
      // `requester` holds a platform user id; a cleared or unknown one shows as —
      requesterName: personName(people, c.requester) ?? '',
      counterpartyName: (c.counterparty && cpName.get(c.counterparty)) || '',
    }))
  }, [contracts, counterparties, people])

  const status = error ? (
    <p className="pb-empty mx-alt">These contracts could not be loaded. Check your connection and try again.</p>
  ) : loading ? (
    <div className="pb-loading">
      <RingWords size="md" label="Loading contracts…" />
    </div>
  ) : null

  return (
    <ListPage
      module
      title="Contracts"
      newLabel="New Contract"
      onNew={() => navigate('/requests/new')}
      items={items}
      getId={(c) => c.contract_key}
      columns={columns}
      tabs={tabs}
      status={status}
      counting={loading}
      cols="minmax(240px, 2.2fr) minmax(104px, 1fr) minmax(140px, 1fr) minmax(112px, 1fr) minmax(76px, 1fr) 32px"
      searchPlaceholder="Search contracts"
      searchText={(c) =>
        [c.contract_key, c.title, c.counterpartyName, c.requesterName, labelOf(CONTRACT_TYPE_LABEL, c.type)]
          .filter(Boolean)
          .join(' ')
      }
      rowHref={(c) => `/requests/${c.contract_key}`}
      emptyLabel="No contracts here."
      rowMenu={() => [{ label: 'Open', onSelect: (row) => navigate(`/requests/${row.contract_key}`) }]}
    />
  )
}
