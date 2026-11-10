// Every backend read and write the Word add-in's Playbook review pane makes.
//
// The pane runs on Legal Brain's own objects, the ones the app's contract review uses: the
// playbooks are OBJ_lb_playbook (read with `usePlaybooks` in ./playbooks), and a review is one
// OBJ_lb_contract (`source: 'word'`) with its OBJ_lb_contract_review_clause rows (the shapes in
// ./contracts). Storage goes through the app's five object-agnostic bindings (`./bindings`).
//
// The two automations (review and refine) go through `useCallable`, each through a data source
// on the app's global page. If a binding's id is empty, the call never reaches the network: it
// throws `NotSetUpError`, which the pane shows as a plain message.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

import { ENTITY, FETCH, FETCH_ONE, type LeafFilter, andFilter, extractRecord, extractRecords, gte, pageInput } from './bindings'
import { type AutomationOutcome, useCallable } from './callable'
import { WORD_ADD_IN_REFINE_CLAUSE, WORD_ADD_IN_REVIEW_DOCUMENT } from './callables'
import { type ContractRow, REVIEW_CLAUSES_LIMIT, type ReviewClauseRow } from './contracts'

// "LB | review.analyse_document": finds or makes the reader's OBJ_lb_contract for this document
// and playbook, scores every clause of the playbook's published version into its review clause
// rows, and answers `{ contractId, contractKey }`. Data source "Word add-in | Review document",
// in `./callables` (its id is still to come from the backend).
export const REVIEW_DOCUMENT = WORD_ADD_IN_REVIEW_DOCUMENT

// "Chargepoint || Refine With AI" — Edit with AI. Data source "Word add-in | Refine clause", in
// `./callables`. It replaced e_6ae4e0ef417713780eed649f, which had no `playbook_key` and so could
// only find playbooks imported from Enterprise Brain.
export const REFINE_PLAYBOOK_CLAUSE = WORD_ADD_IN_REFINE_CLAUSE

/** Thrown, with no network call, when an automation's data source is not on this workspace yet. */
export class NotSetUpError extends Error {}

export const ANALYSIS_NOT_SET_UP = 'Playbook review is not set up on this workspace yet.'
export const REFINE_NOT_SET_UP = 'Edit with AI is not set up on this workspace yet.'

export const isAnalysisSetUp = Boolean(REVIEW_DOCUMENT.id)
export const isRefineSetUp = Boolean(REFINE_PLAYBOOK_CLAUSE.id)

// ─── What the review answers ────────────────────────────────────────────────

/** "LB | review.analyse_document"'s parameters, named and typed as the automation declares them. */
export interface ReviewDocumentInput {
  documentText: string
  playbook_key: string
  document_title: string
  document_url: string
  document_hash: string
  /**
   * LB-550: a run from a request document's side pane is `request` and names the document, its
   * version and the request, so the document's delete can take it with it
   * (legal-document.run-playbook.r.where-a-run-is-kept). Left out, the run is the Word add-in's.
   */
  source?: 'word' | 'request'
  document_id?: string
  /** a whole number, sent as text as the automation declares it */
  document_version?: string
  request_id?: string
}

type ReviewReply = AutomationOutcome & { contractId?: unknown; contractKey?: unknown }

/** The contract the review wrote, or nothing when it names none. */
export function selectContractKey(reply: unknown): string | undefined {
  const key = (reply as ReviewReply | null)?.contractKey
  return typeof key === 'string' && key.trim() ? key.trim() : undefined
}

export interface RefinedWording {
  wording: string
  diffHtml?: string
}

export function selectRefinedWording(reply: unknown): RefinedWording | undefined {
  const result = reply as { updatedClauseText?: unknown; diffHtml?: unknown } | null
  const wording = result?.updatedClauseText
  if (typeof wording !== 'string' || !wording.trim()) return undefined
  const diffHtml = typeof result?.diffHtml === 'string' && result.diffHtml ? result.diffHtml : undefined
  return { wording, ...(diffHtml ? { diffHtml } : {}) }
}

// ─── The review rows ────────────────────────────────────────────────────────

/** A row's own stamp, which the read hands back beside its fields (`flattenRecord`). */
type Stamped = { modifiedTime?: number }

/** One review as the pane reads it: the contract row and its clauses, in reading order. */
export interface WrittenReview {
  contract: ContractRow & Stamped
  clauses: (ReviewClauseRow & Stamped)[]
}

/** Which run's contract to look for, when the review's answer was lost on the way back. */
export interface ReviewLookup {
  /** The document the run was given (see `documentIdentity` in the Word pane). */
  documentHash: string
  /** The playbook the run was given. */
  playbookKey: string
  /** The signed-in user: the contract is theirs. */
  userId: string
  /** When the run started, in epoch ms: an older contract is an earlier run's. */
  since: number
  /** Where the run was made: the Word add-in (the default) or a request document's side pane. */
  source?: 'word' | 'request'
}

const eq = (property: string, value: unknown): LeafFilter => ({ property, filter: { operator: 'EQUAL', value } })

// The automation keeps one contract per (reader, source 'word', document, playbook) and updates
// it on every run, so these four name it. A run from a request document's side pane keeps its own
// under source 'request' (LB-550), so the source is part of the lookup. The storage filter names a row's own stamps by short
// names: `oUId` is ownerUserId and `mTm` modifiedTime (the long names filter nothing).
export function reviewLookupFilter({ documentHash, playbookKey, userId, since, source = 'word' }: ReviewLookup) {
  return andFilter([
    eq('properties.source', source),
    eq('properties.document_hash', documentHash),
    eq('properties.review_playbook_key', playbookKey),
    eq('oUId', userId),
    gte('mTm', since),
  ])
}

/**
 * Has this run finished writing the review? The automation writes the contract first (found or
 * made), then every clause row, then the contract's `review_counts` last, so a contract polled
 * mid-run is already new while its clauses are not all there. Done is: some clauses, each one
 * written since the run started, and the contract changed again after the last of them. A row
 * with no stamp to read is not held against the run.
 */
export function isReviewWritten({ contract, clauses }: WrittenReview, since: number): boolean {
  if (clauses.length === 0) return false
  const stamps = clauses.map((clause) => clause.modifiedTime)
  if (stamps.some((at) => typeof at === 'number' && at < since)) return false
  const newest = Math.max(...stamps.map((at) => (typeof at === 'number' ? at : 0)))
  return typeof contract.modifiedTime !== 'number' || contract.modifiedTime >= newest
}

// ─── The two automations ────────────────────────────────────────────────────

/**
 * The playbook review, in its three steps. `review` runs it on the document and answers the key
 * of the contract it wrote; `readReview` reads that contract and its clauses; `findReview` looks
 * for the contract a run wrote when its answer never came back (see `runPlaybook`).
 */
export function usePlaybookReview() {
  const { call } = useCallable<ReviewReply, ReviewDocumentInput>(REVIEW_DOCUMENT, 'The playbook review did not run.')
  const { mutateAsync } = useExecuteWorkflowNodeMutation()

  const review = useCallback(
    async (input: ReviewDocumentInput): Promise<string> => {
      if (!REVIEW_DOCUMENT.id) throw new NotSetUpError(ANALYSIS_NOT_SET_UP)
      const contractKey = selectContractKey(await call(input))
      if (!contractKey) throw new Error('The review could not check this document against the playbook. Try again.')
      return contractKey
    },
    [call],
  )

  // `contract` on a review clause holds the contract's KEY, as the app's review reads it
  const readClauses = useCallback(
    async (contractKey: string): Promise<WrittenReview['clauses']> => {
      const envelope = await mutateAsync({
        data: {
          id: FETCH.id,
          context: FETCH.context,
          inputs: {
            ...FETCH.storedInputs,
            object_type: ENTITY.contractReviewClause,
            triggerInputCondition: andFilter([eq('properties.contract', contractKey)]),
            sortBy: [
              { field: 'properties.n', order: 'ASC' },
              { field: 'id', order: 'ASC' },
            ],
            page: pageInput(REVIEW_CLAUSES_LIMIT),
            searchField: {},
          },
        },
      })
      return extractRecords<WrittenReview['clauses'][number]>(envelope)
    },
    [mutateAsync],
  )

  const readReview = useCallback(
    async (contractKey: string): Promise<WrittenReview | undefined> => {
      const envelope = await mutateAsync({
        data: {
          id: FETCH_ONE.id,
          context: FETCH_ONE.context,
          inputs: {
            ...FETCH_ONE.storedInputs,
            object_type: ENTITY.contract,
            triggerInputCondition: andFilter([eq('properties.contract_key', contractKey)]),
          },
        },
      })
      const contract = extractRecord<WrittenReview['contract']>(envelope)
      if (!contract) return undefined
      return { contract, clauses: await readClauses(contract.contract_key || contractKey) }
    },
    [mutateAsync, readClauses],
  )

  const findReview = useCallback(
    async (lookup: ReviewLookup): Promise<WrittenReview | undefined> => {
      const envelope = await mutateAsync({
        data: {
          id: FETCH.id,
          context: FETCH.context,
          inputs: {
            ...FETCH.storedInputs,
            object_type: ENTITY.contract,
            triggerInputCondition: reviewLookupFilter(lookup),
            sortBy: [{ field: 'mTm', order: 'DESC' }],
            page: pageInput(1),
            searchField: {},
          },
        },
      })
      const contract = extractRecords<WrittenReview['contract']>(envelope)[0]
      if (!contract?.contract_key) return undefined
      return { contract, clauses: await readClauses(contract.contract_key) }
    },
    [mutateAsync, readClauses],
  )

  return { review, readReview, findReview }
}

export interface RefineInput {
  /**
   * The playbook's Enterprise Brain artifact id: the old lookup, used only when `playbook_key` is
   * empty (a playbook imported from Enterprise Brain still carries one).
   */
  id: string
  /** The Legal Brain playbook's key: Edit with AI reads its published version by it. */
  playbook_key: string
  clauseId: string
  provisionName: string
  clauseText: string
  updatedClauseText: string
  userQuery: string
}

/** Rewords one clause's proposal from the reader's instruction. */
export function useRefinePlaybookClause() {
  const { call } = useCallable<AutomationOutcome & { updatedClauseText?: unknown }, RefineInput>(
    REFINE_PLAYBOOK_CLAUSE,
    'Edit with AI did not run.',
  )

  return useCallback(
    async (input: RefineInput): Promise<RefinedWording> => {
      if (!REFINE_PLAYBOOK_CLAUSE.id) throw new NotSetUpError(REFINE_NOT_SET_UP)
      const refined = selectRefinedWording(await call(input))
      if (!refined) throw new Error('Edit with AI sent back no wording. Try a different instruction.')
      return refined
    },
    [call],
  )
}
