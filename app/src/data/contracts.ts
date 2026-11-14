// OBJ_lb_contract and OBJ_lb_contract_review_clause — the reads behind Contracts, the
// contract page and Review (LB-40). Almost every write goes through the review and contract
// automations in ./reviewActions; the one exception is `useCreateContract` at the foot of
// this file, which exists because no automation creates a bare contract.
//
// THE HANDLE FOR A CONTRACT IS ITS `contract_key` (`REQ-149`). The seed kept each row's
// source key as its record id, and the automations address the row by that key
// (`recordId: contract_key`), so for these rows the id and the key are the same string.
// Reads still filter on `properties.contract_key`, the field the object declares as its
// primary key, so a row created later with a generated id is found the same way.
//
// Where a contract's pieces live, read off the automations, not guessed:
//
//   * REVIEW CLAUSES: `OBJ_lb_contract_review_clause.contract` holds the contract KEY,
//     one row per clause, numbered `n` (the `contract_n` index).
//   * ITS TEXT: review.start looks for the counterparty's version on the
//     `OBJ_lb_request_document` rows whose `contract` is the key, and their
//     `OBJ_lb_document_version` rows with `side: theirs`. That version's `content` is the
//     full text as HTML blocks (h1/h2/p, with del/ins tracked changes). A legal_document
//     keeps no text on its versions, only the file — so a contract opened from a legal
//     request shows its files, and its text only once a version row exists.
//   * ITS LINKED REQUEST: `legalRequestId` is the legal_request row id. Its activity and
//     documents are read with the intake hooks (./intakeRecords).
//   * ITS OWN ACTIVITY: the automations log to `legal_activity` with `contractId` set (and
//     `requestId` when there is a linked request); the demo seed's rows are on
//     `OBJ_lb_request_activity` with `contract` set. Both are read and shown together.
//
// Filters and sorts use the wire path (`properties.status`); the record comes back flat.

import { useMemo } from 'react'

import { useCreateRecord, useData } from '@/lib/data'
import type { UseDataResult } from '@/lib/data'

import { ENTITY, type LeafFilter } from './bindings'
import {
  adaptActivity,
  adaptRequest,
  type LegalActivityRow,
  type LegalRequestRow,
  type RequestActivityRow,
  type RequestRow,
} from './intakeRecords'
import type { ReviewCounts, ReviewFlag } from './reviewActions'
import { GATED_READS } from './gatedReads'

// ─── Rows ────────────────────────────────────────────────────────────────────

export type ContractStatus = 'new' | 'progress' | 'waiting' | 'done' | 'cancelled'

export const CONTRACT_STATUSES: ContractStatus[] = ['new', 'progress', 'waiting', 'done', 'cancelled']

export interface ContractRow {
  /** The record id — the same string as the key for every row today. */
  id: string
  /** `REQ-<n>`, the handle every automation takes. */
  contract_key: string
  title?: string
  /** contract_review | new_contract | legal_question | signature */
  type?: string
  /** a platform USER id (was a member key until dec 2026-11-02; "" when cleared) */
  requester?: string
  team?: string
  status?: ContractStatus
  /** epoch ms */
  due?: number
  /** epoch ms */
  created_at?: number
  /** epoch ms */
  updated_at?: number
  /** epoch ms */
  completed_at?: number
  /** epoch ms */
  cancelled_at?: number
  /** an OBJ_lb_counterparty row id */
  counterparty?: string
  /** the matched playbook's KEY */
  playbook?: string
  /** legacy copy of `playbook`, kept by match_contract */
  playbook_key?: string
  template_key?: string
  review_key?: string
  /** the document name shown on the paper */
  review_name?: string
  /** the playbook the current review was graded against */
  review_playbook_key?: string
  review_playbook_version?: number
  /** redline | new (their paper) */
  review_mode?: string
  review_counts?: ReviewCounts
  detail?: string
  first_pass_summary?: string
  first_pass_flags?: ReviewFlag[]
  /** the legal_request row id this contract was opened from */
  legalRequestId?: string
  /** where the review came from: the Word add-in, or a request */
  source?: 'word' | 'request'
  /** the reviewed document's title, url and hash, for a review run from Word */
  document_title?: string
  document_url?: string
  /** SHA-256 hex of the document's url, else its text: one review row per document */
  document_hash?: string
}

/** Where one review clause lands against the playbook. */
export type ClauseStatus =
  | 'walkaway'
  | 'fallback'
  | 'preferred'
  | 'missing'
  | 'not_in_playbook'
  | 'unscored'

/** The grades a person can give a clause — every status but `unscored`. */
export const CLAUSE_GRADES: Exclude<ClauseStatus, 'unscored'>[] = [
  'walkaway',
  'fallback',
  'preferred',
  'missing',
  'not_in_playbook',
]

/** What was done with a clause. `open` until someone acts on it. */
export type ClauseDecision = 'open' | 'tracked' | 'clean' | 'comment' | 'accepted' | 'dismissed'

export interface ClauseSegment {
  /** ins | del | text */
  kind?: string
  text?: string
}

export interface ClauseOption {
  key?: string
  label?: string
  summary?: string
  text?: string
  lands?: string
  note?: string
  segments?: ClauseSegment[]
}

export interface ReviewClauseRow {
  id: string
  /** `<contract_key>-rc-<n>` for a review.start clause; the seed's own key otherwise */
  clause_key: string
  /** the contract's KEY */
  contract: string
  n: number
  heading: string
  /** the clause as it reads in their version */
  text?: string
  /** our wording, before their edit */
  original?: string
  status: ClauseStatus
  topic?: string
  summary?: string
  /** the playbook's position */
  why?: string
  issue?: string
  need?: string
  concede?: string
  escalate?: string
  their_text?: string
  position?: Record<string, unknown>
  before?: Record<string, unknown>
  /** their edit as tracked changes */
  segments?: ClauseSegment[]
  deep_summary?: string
  reasoning?: { text?: string; quote?: string }[]
  options?: ClauseOption[]
  rule?: { preferred?: string; walkaway?: string; fallback?: string }
  /** the OBJ_lb_playbook_clause key it was graded against */
  playbook_clause?: string
  /**
   * A missing clause's place, from the run (LB-632): the section it should follow, as the
   * document numbers and titles it. Both unset on a missing clause means the end of the document.
   */
  insert_after_number?: string
  insert_after_title?: string
  /** A missing clause the playbook wants in the contract; false when it wants it absent (LB-632). */
  should_add?: boolean
  decision?: ClauseDecision
  /** a platform USER id (was a member key until dec 2026-11-02) */
  decided_by?: string
  /** epoch ms */
  decided_at?: number
}

/** A document on a contract (OBJ_lb_request_document with `contract` set). */
export interface ContractDocumentRow {
  id: string
  document_key: string
  contract?: string
  title?: string
  tag?: string
  /** whose paper: ours | theirs */
  side?: string
  current_version?: number
  doc_order?: number
  /** epoch ms */
  created_at?: number
}

/** One version of a contract document (OBJ_lb_document_version). */
export interface ContractVersionRow {
  id: string
  version_key: string
  /** the document's KEY */
  document: string
  number?: number
  name?: string
  /** a platform USER id (was a member key until dec 2026-11-02) */
  by?: string
  by_label?: string
  /** ours | theirs */
  side?: string
  /** epoch ms */
  created_at?: number
  note?: string
  file_name?: string
  /** the full text as HTML blocks */
  content?: string
  is_redline?: boolean
}

/** A seeded activity row (OBJ_lb_request_activity with `contract` set). */
interface ContractActivitySeedRow {
  id: string
  activity_key: string
  contract?: string
  seq?: number
  /** a platform USER id (was a member key until dec 2026-11-02) */
  who?: string
  who_label?: string
  what?: string
  kind?: string
  via?: string
  at?: number
  to_name?: string
  message_subject?: string
  message_body?: string
  rule_text?: string
  links?: string[]
  portal?: boolean
}

// ─── Labels — the codes are data, these words are the screen's ───────────────

export const CONTRACT_STATUS_LABEL: Record<ContractStatus, string> = {
  new: 'New',
  progress: 'In progress',
  waiting: 'Waiting',
  done: 'Completed',
  cancelled: 'Cancelled',
}

export const CONTRACT_TYPE_LABEL: Record<string, string> = {
  contract_review: 'Contract review',
  new_contract: 'New contract',
  legal_question: 'Legal question',
  signature: 'Signature',
}

export const CLAUSE_STATUS_LABEL: Record<ClauseStatus, string> = {
  walkaway: 'Not acceptable',
  fallback: 'Fallback',
  preferred: 'Starting Position',
  missing: 'Missing',
  not_in_playbook: 'Not in playbook',
  unscored: 'Not graded yet',
}

export const CLAUSE_DECISION_LABEL: Record<ClauseDecision, string> = {
  open: 'Open',
  tracked: 'Applied as a tracked change',
  clean: 'Applied as a clean redraft',
  comment: 'Commented',
  accepted: 'Accepted',
  dismissed: 'Dismissed',
}

/** The playbook a contract is reviewed against: the matched one, or its legacy copy. */
export const playbookOf = (c: Pick<ContractRow, 'playbook' | 'playbook_key'>) =>
  c.playbook || c.playbook_key || undefined

/**
 * The wording a comment on a clause carries: its first option's, else what we can concede
 * to, else what we need. The seed's clauses hold no comment of their own.
 */
export const clauseComment = (c: Pick<ReviewClauseRow, 'options' | 'concede' | 'need'>) =>
  c.options?.[0]?.text || c.concede || c.need || ''

const eq = (property: string, value: unknown): LeafFilter => ({
  property,
  filter: { operator: 'EQUAL', value },
})

// ─── Reads ───────────────────────────────────────────────────────────────────

export const CONTRACTS_LIMIT = 200

/**
 * Every contract, by (status, updated_at) — the object's `status_updated` index — with
 * `id` last so a tie never repeats or skips a row. The list's status tabs narrow these on
 * the screen; there are a few dozen contracts, not thousands.
 */
export function useContracts() {
  const { data, loading, error, hasMore } = useData<ContractRow[]>('contracts', 'storage', {
    object: ENTITY.contract,
    sort: [
      { field: 'properties.status', order: 'ASC' },
      { field: 'properties.updated_at', order: 'DESC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: CONTRACTS_LIMIT,
  })
  return { contracts: data ?? [], loading, error, hasMore }
}

/** One contract, by its key. `object: ''` leaves the query disabled with no key. */
export function useContract(contractKey: string | undefined) {
  const where = useMemo(
    () => (contractKey ? [eq('properties.contract_key', contractKey)] : []),
    [contractKey],
  )
  const { data, loading, error, refetch } = useData<ContractRow[]>('contract', 'storage', {
    object: contractKey ? ENTITY.contract : '',
    where,
    limit: 1,
  })
  return { contract: data?.[0], loading, error, refetch }
}

/**
 * The intake request a contract was opened from, by its legal_request ROW id
 * (`contract.legalRequestId`) — `useRequest` takes the number instead. Disabled with none.
 */
export function useLinkedRequest(requestRowId: string | undefined) {
  // through the request's gated read when it exists (LB-109, ./gatedReads): a contract page
  // must not become the way round the request's own read rule
  const gated = GATED_READS.request
  const storage = {
    object: requestRowId ? ENTITY.legalRequest : '',
    where: [
      // A deleted request is not shown here either (LB-138). A contract opened from one is a
      // real case: the delete does not cascade, so the contract outlives it and would
      // otherwise keep rendering a request nobody can reach any more.
      { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
      eq('id', requestRowId ?? ''),
    ],
    limit: 1,
  }
  const { data, loading, error } = useData<LegalRequestRow[]>(
    'contract-linked-request',
    gated ? 'callable' : 'storage',
    gated
      ? { binding: requestRowId ? gated : null, object: ENTITY.legalRequest, parameters: { id: requestRowId ?? '' }, limit: 1 }
      : storage,
  )
  const request = useMemo<RequestRow | undefined>(
    () => (data?.[0] ? adaptRequest(data[0]) : undefined),
    [data],
  )
  return { request, loading, error }
}

export const REVIEW_CLAUSES_LIMIT = 300

/** A contract's review clauses in reading order, by (contract, n) — the `contract_n` index. */
export function useContractReviewClauses(contractKey: string | undefined) {
  const where = useMemo(
    () => (contractKey ? [eq('properties.contract', contractKey)] : []),
    [contractKey],
  )
  const { data, loading, error } = useData<ReviewClauseRow[]>('contract-review-clauses', 'storage', {
    object: contractKey ? ENTITY.contractReviewClause : '',
    where,
    sort: [
      { field: 'properties.n', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: REVIEW_CLAUSES_LIMIT,
  })
  return { clauses: data ?? [], loading, error }
}

const CONTRACT_DOCUMENT_LIMIT = 50

/** The documents filed on the contract itself, in their order. */
export function useContractDocuments(contractKey: string | undefined) {
  const where = useMemo(
    () => (contractKey ? [eq('properties.contract', contractKey)] : []),
    [contractKey],
  )
  const { data, loading, error } = useData<ContractDocumentRow[]>('contract-documents', 'storage', {
    object: contractKey ? ENTITY.requestDocument : '',
    where,
    sort: [
      { field: 'properties.doc_order', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: CONTRACT_DOCUMENT_LIMIT,
  })
  return { documents: data ?? [], loading, error }
}

const CONTRACT_VERSION_LIMIT = 100

/**
 * Every version of the given contract documents, in ONE read (`IN` on the document key),
 * newest first by number.
 */
export function useContractDocumentVersions(documentKeys: string[]) {
  const key = documentKeys.join(',')
  const where = useMemo<LeafFilter[]>(
    () =>
      documentKeys.length > 0
        ? [{ property: 'properties.document', filter: { operator: 'IN', value: documentKeys } }]
        : [],
    // the joined keys are the real identity; the array is rebuilt every render
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )
  const { data, loading, error } = useData<ContractVersionRow[]>(
    'contract-document-versions',
    'storage',
    {
      object: documentKeys.length > 0 ? ENTITY.documentVersion : '',
      where,
      sort: [
        { field: 'properties.number', order: 'DESC' },
        { field: 'id', order: 'ASC' },
      ],
      limit: CONTRACT_VERSION_LIMIT,
    },
  )
  return { versions: data ?? [], loading, error }
}

/**
 * The text Review shows: the newest COUNTERPARTY version of the contract's documents —
 * the one review.start reviews (it refuses a contract with none). Falls back to the newest
 * version of any side, so a contract on our paper still shows its text.
 */
export function useContractText(contractKey: string | undefined) {
  const docs = useContractDocuments(contractKey)
  const keys = useMemo(() => docs.documents.map((d) => d.document_key), [docs.documents])
  const vers = useContractDocumentVersions(keys)
  const version = useMemo(() => {
    const withText = vers.versions.filter((v) => (v.content ?? '').trim() !== '')
    const newest = (rows: ContractVersionRow[]) =>
      [...rows].sort((a, b) => (b.number ?? 0) - (a.number ?? 0) || (b.created_at ?? 0) - (a.created_at ?? 0))[0]
    return newest(withText.filter((v) => v.side === 'theirs')) ?? newest(withText)
  }, [vers.versions])
  return {
    version,
    documents: docs.documents,
    versions: vers.versions,
    loading: docs.loading || vers.loading,
    error: docs.error ?? vers.error,
  }
}

const CONTRACT_ACTIVITY_LIMIT = 200

/** What the automations logged on the contract (legal_activity with `contractId` set). */
function useContractLegalActivity(contractKey: string | undefined): UseDataResult<LegalActivityRow[]> {
  return useData<LegalActivityRow[]>('contract-legal-activity', 'storage', {
    object: contractKey ? ENTITY.legalActivity : '',
    where: [eq('properties.contractId', contractKey ?? '')],
    sort: [
      { field: 'properties.at', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: CONTRACT_ACTIVITY_LIMIT,
  })
}

/** The demo seed's activity on the contract (OBJ_lb_request_activity with `contract` set). */
function useContractSeedActivity(contractKey: string | undefined) {
  return useData<ContractActivitySeedRow[]>('contract-seed-activity', 'storage', {
    object: contractKey ? ENTITY.requestActivity : '',
    where: [eq('properties.contract', contractKey ?? '')],
    sort: [
      { field: 'properties.at', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: CONTRACT_ACTIVITY_LIMIT,
  })
}

/**
 * The contract's own activity, in the intake row shape so one list can show it beside the
 * linked request's. The two sources are merged and ordered by `at`; a row both reads
 * return (a legal_activity row on the contract AND its request) is shown once, by id.
 */
export function useContractActivity(contractKey: string | undefined) {
  const legal = useContractLegalActivity(contractKey)
  const seed = useContractSeedActivity(contractKey)
  const activity = useMemo<RequestActivityRow[]>(
    () => [
      ...(legal.data ?? []).map((r) => adaptActivity(r)),
      ...(seed.data ?? []).map((r) => ({
        id: r.id,
        activity_key: r.activity_key,
        who: r.who,
        who_label: r.who_label,
        what: r.what,
        kind: r.kind,
        via: r.via,
        at: r.at,
        to_name: r.to_name,
        message_subject: r.message_subject,
        message_body: r.message_body,
        rule_text: r.rule_text,
        links: r.links,
        portal: r.portal,
      })),
    ],
    [legal.data, seed.data],
  )
  return { activity, loading: legal.loading || seed.loading, error: legal.error ?? seed.error }
}

/** Two activity lists as one, by `at` then row id (the reads' own order), each row once. */
export function mergeActivity(...lists: RequestActivityRow[][]): RequestActivityRow[] {
  const byId = new Map<string, RequestActivityRow>()
  for (const list of lists) for (const row of list) if (!byId.has(row.id)) byId.set(row.id, row)
  // code-unit compare, not localeCompare, so a tie reads as the server's `id ASC` does
  return [...byId.values()].sort((a, b) => (a.at ?? 0) - (b.at ?? 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
}


// ─── Making one ──────────────────────────────────────────────────────────────

/**
 * Create a contract row.
 *
 * DIRECT, NOT THROUGH AN AUTOMATION, and that is a gap rather than a preference: no
 * automation on this tenant creates a bare contract. `LB | contract.open_from_request` makes
 * one FROM a request, and the review automations write to one that already exists — but
 * "someone starts a contract from scratch" has no server-side path. (A playbook used to be
 * made the same way; it now has `LB | playbook.create`, see `useCreatePlaybookDraft`.)
 *
 * The screen that calls it used to write to a local store instead, so a contract you made
 * never appeared in the list that reads this object.
 */
export const useCreateContract = () => useCreateRecord<ContractRow>(ENTITY.contract)

const token = () => Math.random().toString(36).slice(2, 8)

/**
 * A new contract's key.
 *
 * `contract_key` is the object's PRIMARY KEY and its only unique key, so a collision is
 * refused by the platform rather than silently merging two contracts — which is why a random
 * token is safe here where a counter would need a read first. The `REQ-` prefix matches the
 * rows already stored.
 */
export const newContractKey = () => `REQ-${token()}`
