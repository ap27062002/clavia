// Every backend read and write the Word add-in's Playbook review pane makes.
//
// Storage goes through the app's five object-agnostic bindings (`./bindings`), with the object
// named per call. The three objects below belong to the add-in, not to Legal Brain, so they stay
// here and are not added to `ENTITY`.
//
// The two automations (analyse and refine) go through `useCallable`, each through a data source on
// the app's global page. If a binding's id is ever empty, the call never reaches the network: it
// throws `NotSetUpError`, which the pane shows as a plain message.

import { useCallback, useMemo } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

import { useData } from '@/lib/data'

import { FETCH, FETCH_ONE, type LeafFilter, andFilter, extractRecord, extractRecords, gte, pageInput } from './bindings'
import { type AutomationOutcome, useCallable } from './callable'
import { WORD_ADD_IN_ANALYSE_DOCUMENT_PLAYBOOK } from './callables'

/** Published playbooks are artifacts of this object. */
const ARTIFACT_OBJECT = 'e_artifact_detail'
/** The playbook records the artifacts point at. */
const PLAYBOOK_OBJECT = 'e_playbook'
/** One review row per playbook, written by "Playbook | Analyse document". */
const REVIEW_OBJECT = 'ms_addin_contract_review'

// "Playbook | Analyse document": reads the playbook from e_playbook, judges the document against
// it, and writes the review into one `ms_addin_contract_review` row, answering `{ recordId }`.
// Data source "Word add-in | Analyse document (playbook)", in `./callables`.
export const ANALYSE_PLAYBOOK_DOCUMENT = WORD_ADD_IN_ANALYSE_DOCUMENT_PLAYBOOK

// "Chargepoint || Refine With AI" — Edit with AI. Data source "Word add-in | Refine clause".
export const REFINE_PLAYBOOK_CLAUSE = {
  id: 'e_6ae4e0ef417713780eed649f',
  context: { appName: 'callables', resourceName: 'callables_call_automation', resourceVersion: 3186 },
  automationId: '6ab4da6257877b064e8fe265',
  storedInputs: {
    automationId: '6ab4da6257877b064e8fe265',
    version: '-1',
    runtimeConnections: {},
    parameters: {
      id: '{{id}}',
      clauseId: '{{clauseId}}',
      provisionName: '{{provisionName}}',
      clauseText: '{{clauseText}}',
      updatedClauseText: '{{updatedClauseText}}',
      userQuery: '{{userQuery}}',
    },
    synchronous: true,
  },
  overridable: ['id', 'clauseId', 'provisionName', 'clauseText', 'updatedClauseText', 'userQuery'],
} as const

/** Thrown, with no network call, when an automation's data source is not on this workspace yet. */
export class NotSetUpError extends Error {}

export const ANALYSIS_NOT_SET_UP = 'Playbook analysis is not set up on this workspace yet.'
export const REFINE_NOT_SET_UP = 'Edit with AI is not set up on this workspace yet.'

export const isAnalysisSetUp = Boolean(ANALYSE_PLAYBOOK_DOCUMENT.id)
export const isRefineSetUp = Boolean(REFINE_PLAYBOOK_CLAUSE.id)

// ─── What the analysis answers ──────────────────────────────────────────────

type AnalyseReply = AutomationOutcome & { recordId?: unknown }

/** The review row the analysis wrote, or nothing: it answers "" when any step failed. */
export function selectRecordId(reply: unknown): string | undefined {
  const id = (reply as { recordId?: unknown } | null)?.recordId
  return typeof id === 'string' && id.trim() ? id.trim() : undefined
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

// ─── The playbook library ───────────────────────────────────────────────────

/** A stored row as `useData` hands it back: its fields flat beside its id. */
export type FlatRecord = Record<string, unknown> & { id: string }

const LIBRARY_LIMIT = 200

// published playbooks only: an artifact with no uniqueName was never published
const PUBLISHED_PLAYBOOKS: LeafFilter[] = [
  { property: 'properties_uniqueName', filter: { operator: 'EXISTS', value: undefined } },
  { property: 'properties_artifactType', filter: { operator: 'EQUAL', value: 'PLAYBOOK' } },
]

/** Every published playbook artifact, and the playbook records they point at. */
export function useWordPlaybookLibrary(playbookIdsOf: (artifacts: FlatRecord[]) => string[]) {
  const artifacts = useData<FlatRecord[]>('word-playbook-artifacts', 'storage', {
    object: ARTIFACT_OBJECT,
    where: PUBLISHED_PLAYBOOKS,
    limit: LIBRARY_LIMIT,
  })
  const artifactRows = artifacts.data
  const ids = useMemo(() => (artifactRows ? playbookIdsOf(artifactRows) : []), [artifactRows, playbookIdsOf])
  // by id, so a record missing from the answer means the reader may not see it, not that it is old
  const where = useMemo<LeafFilter[]>(() => [{ property: 'id', filter: { operator: 'IN', value: ids } }], [ids])
  const playbooks = useData<FlatRecord[]>('word-playbook-records', 'storage', {
    object: ids.length > 0 ? PLAYBOOK_OBJECT : '',
    where,
    limit: Math.max(ids.length, 1),
  })

  return {
    artifacts: artifactRows,
    playbooks: playbooks.data,
    loading: artifacts.loading || (ids.length > 0 && playbooks.loading),
    error: artifacts.error ?? playbooks.error,
    refetch: artifacts.refetch,
  }
}

// ─── The review rows ────────────────────────────────────────────────────────

/** Which run's row to look for, when the analysis's answer was lost on the way back. */
export interface ReviewLookup {
  /** The e_playbook record id the run was given. */
  playbookId: string
  /** The signed-in user: the row is theirs, or they changed it last. */
  userId: string
  /** When the run started, in epoch ms: an older row is an earlier run's. */
  since: number
}

// The storage filter names a row's own stamps by short names, not as `useData` reads them back:
// `oUId` is ownerUserId, `lMBy` lastModifiedBy and `mTm` modifiedTime (each checked against
// orbit on 2026-11-01: the long names filter nothing, and say nothing either).
export function reviewLookupFilter({ playbookId, userId, since }: ReviewLookup) {
  const by = (property: string): LeafFilter => ({ property, filter: { operator: 'EQUAL', value: userId } })
  return {
    operator: 'AND',
    filters: [
      { property: 'properties_sourceArtifactId', filter: { operator: 'EQUAL', value: playbookId } },
      gte('mTm', since),
      // the automation keeps one row per playbook and refreshes it in place, so a row another
      // reader made first is still this run's when this reader changed it last
      { operator: 'OR', filters: [by('oUId'), by('lMBy')] },
    ],
  }
}

// ─── The two automations ────────────────────────────────────────────────────

type AnalyseInput = { documentText: string; playbookId: string }

/**
 * The playbook analysis, in its three steps. `analyse` runs it on the document and answers the id
 * of the row it wrote; `readReview` reads that row; `findReview` looks for the row a run wrote
 * when its answer never came back (see `runPlaybook`). Each read answers the record flat, as
 * `useData` does, or nothing.
 */
export function useAnalysePlaybook() {
  const { call } = useCallable<AnalyseReply, AnalyseInput>(
    ANALYSE_PLAYBOOK_DOCUMENT,
    'The playbook analysis did not run.',
  )
  const { mutateAsync } = useExecuteWorkflowNodeMutation()

  const analyse = useCallback(
    async (documentText: string, playbookId: string): Promise<string> => {
      if (!ANALYSE_PLAYBOOK_DOCUMENT.id) throw new NotSetUpError(ANALYSIS_NOT_SET_UP)
      const recordId = selectRecordId(await call({ documentText, playbookId }))
      if (!recordId) throw new Error('The analysis could not review this document against the playbook. Try again.')
      return recordId
    },
    [call],
  )

  const readReview = useCallback(
    async (recordId: string): Promise<FlatRecord | undefined> => {
      const envelope = await mutateAsync({
        data: {
          id: FETCH_ONE.id,
          context: FETCH_ONE.context,
          inputs: {
            ...FETCH_ONE.storedInputs,
            object_type: REVIEW_OBJECT,
            triggerInputCondition: andFilter([{ property: 'id', filter: { operator: 'EQUAL', value: recordId } }]),
          },
        },
      })
      return extractRecord<FlatRecord>(envelope)
    },
    [mutateAsync],
  )

  const findReview = useCallback(
    async (lookup: ReviewLookup): Promise<FlatRecord | undefined> => {
      const envelope = await mutateAsync({
        data: {
          id: FETCH.id,
          context: FETCH.context,
          inputs: {
            ...FETCH.storedInputs,
            object_type: REVIEW_OBJECT,
            triggerInputCondition: reviewLookupFilter(lookup),
            sortBy: [{ field: 'mTm', order: 'DESC' }],
            page: pageInput(1),
            searchField: {},
          },
        },
      })
      return extractRecords<FlatRecord>(envelope)[0]
    },
    [mutateAsync],
  )

  return { analyse, readReview, findReview }
}

export interface RefineInput {
  /** The playbook artifact id. */
  id: string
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
