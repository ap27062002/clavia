// The contract page (LB-40): one OBJ_lb_contract row, its first pass and review counts,
// the playbook it is reviewed against (the lawyer chooses when several apply), its
// documents, and its activity — the contract's own plus, when it was opened from an
// intake request, that request's activity and documents.
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import {
  CLAUSE_STATUS_LABEL,
  CONTRACT_STATUS_LABEL,
  CONTRACT_TYPE_LABEL,
  ENTITY,
  failureMessage,
  labelOf,
  mergeActivity,
  personName,
  playbookOf,
  useAddRequestNote,
  useContract,
  useContractActivity,
  useContractDocuments,
  useContractDocumentVersions,
  useCounterparties,
  useDocumentVersions,
  useLinkedRequest,
  useMatchContract,
  usePeople,
  usePlaybook,
  usePlaybooks,
  useRefresh,
  useForgetFailed,
  useRequestActivity,
  useRequestDocuments,
  type ClauseStatus,
  type ContractRow,
  type ContractStatus,
  type PlaybookCandidate,
  type RequestActivityRow,
  type ReviewCounts,
} from '@/data'
import { earlierControl, earlierPressFailed, shownRequestLines } from './contractThread'
import { ClaviaQuill } from '@/clavia/Quill'
import { WaysMenu, useMenuAnchor } from '@/clavia/shared/Menus'
import { NavIcon } from '@/clavia/icons'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, ChevronDown, FileText } from 'lucide-react'
import { RingNote, RingWords } from '@/clavia/shared/Ring'

const FLAG_STYLE: Record<string, string> = {
  walkaway: 'border-[var(--destructive-border)] bg-[var(--destructive-subtle)] text-[var(--destructive-subtle-foreground)]',
  fallback: 'border-[var(--warning-border)] bg-[var(--warning-subtle)] text-[var(--warning-subtle-foreground)]',
  preferred: 'border-[var(--success-border)] bg-[var(--success-subtle)] text-[var(--success-subtle-foreground)]',
  // review.complete also flags these two: a flag's `k` is the clause's status
  missing: 'border-[var(--cv-line)] bg-[var(--cv-panel)] text-[var(--cv-text)]',
  not_in_playbook: 'border-[var(--cv-line)] bg-[var(--cv-panel)] text-[var(--cv-text)]',
}

const COUNT_ORDER: (keyof ReviewCounts)[] = ['walkaway', 'fallback', 'preferred', 'missing', 'not_in_playbook']

const day = (epoch: number | undefined) =>
  typeof epoch === 'number' ? new Date(epoch).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—'

export default function RequestDetailPage() {
  const { requestId: contractKey } = useParams()
  const { contract, loading, error } = useContract(contractKey)

  if (error) {
    return (
      <PageNote>
        This contract could not be loaded. Check your connection and try again.
      </PageNote>
    )
  }
  if (loading && !contract) return <PageWait label="Loading the contract…" />
  if (!contract) {
    return (
      <PageNote>
        There is no contract {contractKey}. It may have been removed.{' '}
        <Link to="/requests" className="text-[var(--cv-accent)] underline">
          Back to Contracts
        </Link>
      </PageNote>
    )
  }
  // keyed, so paging back through one contract's thread does not carry over to the next
  return <ContractPage key={contract.contract_key} contract={contract} />
}

function PageNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full items-center justify-center p-10 text-center">
      <p className="text-sm text-[var(--cv-text-soft)]">{children}</p>
    </div>
  )
}

/** The page still being read: the ring and its words where a PageNote would sit (LB-571). */
function PageWait({ label }: { label: string }) {
  return (
    <div className="flex h-full items-center justify-center p-10">
      <RingWords size="md" label={label} />
    </div>
  )
}

function ContractPage({ contract }: { contract: ContractRow }) {
  const navigate = useNavigate()
  const people = usePeople()
  const { data: counterparties } = useCounterparties()
  const key = contract.contract_key
  const linkedId = contract.legalRequestId || undefined

  // the linked intake request, and what it holds
  const linked = useLinkedRequest(linkedId)
  // How far back the request's thread has been asked for (LB-328): the newest page first,
  // and each press of "Show earlier activity" one page more, as on the request page.
  const [activityPages, setActivityPages] = useState(1)
  const requestActivity = useRequestActivity(linkedId, activityPages)
  const requestDocs = useRequestDocuments(linkedId)
  const { data: requestVersions } = useDocumentVersions(requestDocs.data)

  // the contract's own
  const own = useContractActivity(key)
  const docs = useContractDocuments(key)
  const docKeys = useMemo(() => docs.documents.map((d) => d.document_key), [docs.documents])
  const versions = useContractDocumentVersions(docKeys)

  // The request lines last drawn stay on screen while a bigger page loads or after it fails,
  // so the thread is not swapped for a loader or an error box (see contractThread.ts).
  const [kept, setKept] = useState<{ id: string | undefined; rows: RequestActivityRow[]; pages: number }>({
    id: undefined,
    rows: [],
    pages: 1,
  })
  if (requestActivity.data && (kept.rows !== requestActivity.data || kept.id !== linkedId || kept.pages !== activityPages)) {
    setKept({ id: linkedId, rows: requestActivity.data, pages: activityPages })
  }
  const held = !!linkedId && kept.id === linkedId && kept.rows.length > 0
  const requestLines = shownRequestLines({
    fresh: requestActivity.data,
    kept: kept.rows,
    held,
    loading: requestActivity.loading,
    error: requestActivity.error,
  })
  const activity = useMemo(() => mergeActivity(requestLines, own.activity), [requestLines, own.activity])
  const activityLoading = own.loading || requestActivity.loading
  const activityError = own.error ?? (held ? undefined : requestActivity.error)
  // A failed press goes back to the page count that loaded; the button then reads Try again.
  const forgetFailed = useForgetFailed()
  const [earlierFailed, setEarlierFailed] = useState(false)
  useEffect(() => {
    if (earlierPressFailed({ error: requestActivity.error, held, pages: activityPages, keptPages: kept.pages })) {
      setEarlierFailed(true)
      setActivityPages(kept.pages)
    }
  }, [requestActivity.error, held, activityPages, kept.pages])
  const newestFailed = !!requestActivity.error && held && !earlierFailed && activityPages <= kept.pages
  const earlier = earlierControl({
    hasMore: requestActivity.hasMore,
    loading: requestActivity.loading,
    pages: activityPages,
    failed: earlierFailed,
    held,
  })

  const refresh = useRefresh()
  const { addNote, isPending: posting } = useAddRequestNote()
  const [reply, setReply] = useState('')
  const [internal, setInternal] = useState(false)

  const sendReply = async () => {
    const text = reply.trim()
    if (!text || !linkedId) return
    try {
      await addNote({ id: linkedId, kind: internal ? 'note' : 'reply', text })
      setReply('')
      refresh(ENTITY.legalActivity, ENTITY.legalRequest)
    } catch (failure) {
      toast(failureMessage(failure, 'This could not be posted.'))
    }
  }

  const status = (contract.status ?? 'new') as ContractStatus
  // a platform user id; a cleared or unknown one names nobody
  const requester = personName(people, contract.requester)
  const counterparty =
    (contract.counterparty && counterparties?.find((c) => c.id === contract.counterparty)?.name) ||
    contract.counterparty ||
    '—'
  const playbookKey = playbookOf(contract)
  const reviewable = Boolean(playbookKey || contract.review_playbook_key)
  const openReview = () => navigate(`/review?contract=${encodeURIComponent(key)}`)
  const counts = contract.review_counts
  const hasCounts = counts && COUNT_ORDER.some((k) => (counts[k] ?? 0) > 0)
  const flags = contract.first_pass_flags ?? []

  // every file the contract has: its own documents, then the linked request's
  const files = [
    ...docs.documents.map((d) => {
      const latest = versions.versions.find((v) => v.document === d.document_key)
      return { id: d.id, title: d.title || d.document_key, sub: latest ? `v${latest.number ?? '?'} · ${latest.by_label || latest.side || ''}` : d.tag }
    }),
    ...(requestDocs.data ?? []).map((d) => {
      const vs = requestVersions.filter((v) => v.document === d.id)
      const latest = vs[vs.length - 1]
      return { id: d.id, title: d.title || 'Untitled document', sub: latest ? `v${latest.number} · ${latest.by_label || latest.side || ''}` : undefined }
    }),
  ]
  const filesLoading = docs.loading || requestDocs.loading

  return (
    <div className="flex h-full">
      <div className="min-w-0 flex-1 overflow-y-auto px-8 py-6">
        <Link to="/requests" className="mb-4 inline-flex items-center gap-1 text-sm text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]">
          <ArrowLeft size={14} /> Contracts
        </Link>

        <header className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs text-[var(--cv-text-soft)]">
              <span className="font-mono">{key}</span>
              <Badge variant="secondary">{CONTRACT_STATUS_LABEL[status] ?? status}</Badge>
            </div>
            <h1 className="cv-serif text-xl text-[var(--cv-text)]">{contract.title || 'Untitled contract'}</h1>
            <p className="mt-1 text-sm text-[var(--cv-text-soft)]">
              {[requester, contract.team, contract.due ? `due ${day(contract.due)}` : null].filter(Boolean).join(' · ')}
            </p>
          </div>
          {reviewable && <Button onClick={openReview}>Review with Clavia</Button>}
        </header>

        {contract.detail && (
          <section className="mb-6">
            <h3 className="mb-2 text-sm font-semibold text-[var(--cv-text)]">The ask</h3>
            <p className="rounded-lg bg-[var(--cv-panel)] p-3 text-sm whitespace-pre-wrap text-[var(--cv-text)]">{contract.detail}</p>
          </section>
        )}

        <section className="mb-6">
          <h3 className="mb-2 text-sm font-semibold text-[var(--cv-text)]">Files</h3>
          {filesLoading && files.length === 0 ? (
            <RingNote label="Loading files…" />
          ) : docs.error || requestDocs.error ? (
            <p className="text-sm text-[var(--cv-text-soft)]">The files could not be loaded.</p>
          ) : files.length === 0 ? (
            <p className="text-sm text-[var(--cv-text-soft)]">No files on this contract yet.</p>
          ) : (
            <div className="flex flex-col gap-1.5">
              {files.map((f) => (
                <div key={f.id} className="flex items-center gap-2 rounded-md border border-[var(--cv-line)] px-3 py-2 text-sm">
                  <FileText size={14} className="text-[var(--cv-text-soft)]" />
                  <span className="min-w-0 flex-1 truncate">{f.title}</span>
                  {f.sub && <span className="text-xs text-[var(--cv-text-soft)]">{f.sub}</span>}
                </div>
              ))}
            </div>
          )}
        </section>

        {(contract.first_pass_summary || flags.length > 0 || hasCounts) && (
          <section className="mb-6">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--cv-text)]">
              <ClaviaQuill tone="paper" size={14} /> First pass
            </h3>
            {hasCounts && (
              <div className="mb-2 flex flex-wrap gap-1.5">
                {COUNT_ORDER.filter((k) => (counts?.[k] ?? 0) > 0).map((k) => (
                  <span key={k} className={`rounded-md border px-2 py-0.5 text-xs ${FLAG_STYLE[k]}`}>
                    {counts?.[k]} {CLAUSE_STATUS_LABEL[k as ClauseStatus].toLowerCase()}
                  </span>
                ))}
              </div>
            )}
            {contract.first_pass_summary && <p className="mb-2 text-sm text-[var(--cv-text)]">{contract.first_pass_summary}</p>}
            <div className="flex flex-col gap-2">
              {flags.map((f, i) => (
                <div key={`${f.topic}-${i}`} className={`rounded-md border px-3 py-2 text-sm ${FLAG_STYLE[f.k] ?? FLAG_STYLE.missing}`}>
                  <b>{f.topic}</b> — {f.text}
                </div>
              ))}
            </div>
            {reviewable && (
              <p className="mt-2 text-xs text-[var(--cv-text-soft)]">
                Suggested next step:{' '}
                <button type="button" className="text-[var(--cv-accent)] underline" onClick={openReview}>
                  Open the Contracts review
                </button>
              </p>
            )}
          </section>
        )}

        <section>
          <h3 className="mb-2 text-sm font-semibold text-[var(--cv-text)]">Activity</h3>
          {activityError ? (
            <p className="text-sm text-[var(--cv-text-soft)]">The activity could not be loaded.</p>
          ) : activityLoading && activity.length === 0 ? (
            <RingNote label="Loading activity…" />
          ) : activity.length === 0 ? (
            <p className="text-sm text-[var(--cv-text-soft)]">Nothing has happened on this contract yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {newestFailed && (
                <p className="flex items-center gap-2 text-sm text-[var(--cv-text-soft)]">
                  The newest activity could not be loaded.
                  <Button size="sm" variant="outline" disabled={requestActivity.loading} onClick={() => requestActivity.refetch()}>
                    Try again
                  </Button>
                </p>
              )}
              {earlierFailed && !requestActivity.loading && (
                <p className="text-sm text-[var(--cv-text-soft)]">Earlier activity could not be loaded.</p>
              )}
              {earlier && (
                <Button
                  size="sm"
                  variant="outline"
                  className="self-start"
                  disabled={earlier.disabled}
                  onClick={() => {
                    // a page that failed is cached as a failure: forget it so Try again reads it
                    if (earlierFailed) forgetFailed(ENTITY.legalActivity)
                    setEarlierFailed(false)
                    setActivityPages((p) => p + 1)
                  }}
                >
                  {earlier.label}
                </Button>
              )}
              {activity.map((a) => (
                <div key={a.id} className="flex gap-2 text-sm">
                  <span className="w-32 flex-none text-xs text-[var(--cv-text-soft)]">{day(a.at)}</span>
                  <span>
                    <b>{a.who_label || personName(people, a.who) || 'Someone'}</b> {a.what || a.message_body}
                    {a.kind === 'note' && <span className="ml-1.5 text-xs text-[var(--cv-text-soft)]">(internal note)</span>}
                  </span>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 flex flex-col gap-2">
            <Textarea
              rows={2}
              placeholder={linkedId ? 'Reply or add an internal note' : 'This contract has no intake request to reply on'}
              value={reply}
              disabled={!linkedId || posting}
              onChange={(e) => setReply(e.target.value)}
            />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-[var(--cv-text-soft)]">
                <input type="checkbox" checked={internal} disabled={!linkedId} onChange={(e) => setInternal(e.target.checked)} />
                Internal note
              </label>
              <Button size="sm" onClick={() => void sendReply()} disabled={!linkedId || posting || !reply.trim()}>
                {posting ? 'Sending…' : 'Send'}
              </Button>
            </div>
          </div>
        </section>
      </div>

      <aside className="w-72 flex-none overflow-y-auto border-l border-[var(--cv-line)] bg-[var(--cv-panel)] p-4">
        <h3 className="mb-3 text-xs font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">Facts</h3>
        <dl className="flex flex-col gap-3 text-sm">
          <Fact label="Type" value={labelOf(CONTRACT_TYPE_LABEL, contract.type) || '—'} />
          <Fact label="Counterparty" value={counterparty} />
          <Fact label="Requester" value={requester ?? '—'} />
          <Fact label="Created" value={day(contract.created_at)} />
          <div>
            <dt className="text-xs text-[var(--cv-text-soft)]">Playbook</dt>
            <dd>
              <PlaybookPicker contract={contract} />
            </dd>
          </div>
          {linkedId && (
            <Fact
              label="Intake request"
              value={
                linked.request ? (
                  <Link to={`/intake/${linked.request.request_key}`} className="text-[var(--cv-accent)] underline">
                    {linked.request.request_key}
                  </Link>
                ) : linked.loading ? (
                  <RingWords label="Loading…" />
                ) : (
                  'Not found — it may have been removed'
                )
              }
            />
          )}
        </dl>
      </aside>
    </div>
  )
}

/**
 * The playbook the contract is reviewed against. "Find a playbook" asks match_contract:
 * one live playbook that applies is set straight away; several come back as candidates,
 * and the lawyer picks one, which is sent back as a manual match.
 */
function PlaybookPicker({ contract }: { contract: ContractRow }) {
  const key = playbookOf(contract)
  const { playbook } = usePlaybook(key)
  const { playbooks: live } = usePlaybooks('live')
  const { matchContract, isPending } = useMatchContract()
  const refresh = useRefresh()
  const [candidates, setCandidates] = useState<PlaybookCandidate[] | null>(null)
  const { anchor, toggle, close } = useMenuAnchor()

  const run = async (playbookKey?: string) => {
    try {
      const result = await matchContract({
        contractKey: contract.contract_key,
        playbookKey,
      })
      refresh(ENTITY.contract)
      if (!playbookKey && (result.candidates?.length ?? 0) > 1) {
        setCandidates(result.candidates ?? [])
        toast('More than one playbook applies. Choose the one to review against.')
      } else {
        setCandidates(null)
        toast(result.message || 'Playbook set.')
      }
    } catch (failure) {
      toast(failureMessage(failure, 'This contract could not be matched to a playbook.'))
    }
  }

  const name = playbook?.name || key
  const choices = candidates ?? live.map((p) => ({ playbook_key: p.playbook_key, name: p.name ?? p.playbook_key }))

  return (
    <div className="flex flex-col gap-1">
      <span className="font-medium text-[var(--cv-text)]">{name || 'None yet'}</span>
      {contract.review_playbook_version && (
        <span className="text-xs text-[var(--cv-text-soft)]">Reviewed against v{contract.review_playbook_version}</span>
      )}
      <button
        className="pb-btn mt-1 self-start"
        type="button"
        aria-haspopup="menu"
        aria-expanded={!!anchor}
        disabled={isPending}
        onClick={toggle}
      >
        {isPending ? 'Matching…' : key ? 'Change' : 'Choose'} <ChevronDown size={12} />
      </button>
      {anchor && (
        <WaysMenu
          small
          anchor={anchor}
          onClose={close}
          ways={[
            { key: '', name: 'Find a playbook for me', icon: <ClaviaQuill tone="paper" size={15} /> },
            { sec: choices.length === 0 ? 'No live playbooks' : candidates ? 'These apply' : 'Live playbooks' },
            ...choices.map((c) => ({
              key: c.playbook_key,
              name: c.name || c.playbook_key,
              on: c.playbook_key === key,
              icon: <NavIcon name="playbooks" className="ico" />,
            })),
          ]}
          onPick={(k) => void run(k || undefined)}
        />
      )}
    </div>
  )
}

function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-[var(--cv-text-soft)]">{label}</dt>
      <dd className="font-medium text-[var(--cv-text)]">{value}</dd>
    </div>
  )
}
