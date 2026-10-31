// Every backend read and write the Word add-in's Playbook review pane makes.
//
// Storage goes through the app's five object-agnostic bindings (`./bindings`), with the object
// named per call. The three objects below belong to the add-in, not to Legal Brain, so they stay
// here and are not added to `ENTITY`.
//
// The two automations (analyse and refine) go through `useCallable`, each through a data source on
// the app's global page (made on orbit on 2026-10-30). If a binding's id is ever empty, the call
// never reaches the network: it throws `NotSetUpError`, which the pane shows as a plain message.

import { useCallback, useMemo } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

import { useCreateRecord, useData } from '@/lib/data'

import { FETCH_ONE, type LeafFilter } from './bindings'
import { type AutomationOutcome, useCallable } from './callable'

/** Published playbooks are artifacts of this object. */
const ARTIFACT_OBJECT = 'e_artifact_detail'
/** The playbook records the artifacts point at. */
const PLAYBOOK_OBJECT = 'e_playbook'
/** The one row the analysis reads the open document from. */
const DOCUMENT_OBJECT = 'chargepoint_document_text'

// "Chargepoint | Legal Use Case | Sending Agreement for Analysis" — the automation the old
// add-in's playbook block ran. Data source "Word add-in | Analyse document".
export const ANALYSE_PLAYBOOK_DOCUMENT = {
  id: 'e_6ae4e0ef417713780eed649c',
  context: { appName: 'callables', resourceName: 'callables_call_automation', resourceVersion: 3186 },
  automationId: '6a6748003e134e549715ae8c',
  storedInputs: {
    automationId: '6a6748003e134e549715ae8c',
    version: '-1',
    runtimeConnections: {},
    parameters: {
      documentText: '{{documentText}}',
      trackedChanges: '{{trackedChanges}}',
      artifactsId: '{{artifactsId}}',
    },
    synchronous: true,
  },
  overridable: ['documentText', 'trackedChanges', 'artifactsId'],
} as const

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

// Writes the open document's two fields onto the row, with the object's checks off, as the old
// add-in's playbook block did (`getSaveDocumentRequest`, www ContractReview/session/network.ts).
// The object's schema gives `trackedChanges` items no fields at all, on QA and on orbit, so a
// checked write of a real tracked change ({ kind, author, date, text }) is refused.
// Data source "Word add-in | Save document", made on orbit on 2026-10-31.
export const SAVE_DOCUMENT = {
  id: 'e_6ae539ee417713780ef28e7d',
  context: { appName: 'storage_by_unifyapps', resourceName: 'storage_by_unifyapps_update_record_fields_by_id' },
  storedInputs: {
    object_type: 'chargepoint_document_text',
    skipSchemaValidation: true,
    recordId: '{{recordId}}',
    updateFields: '{{updateFields}}',
  },
  overridable: ['recordId', 'updateFields'],
} as const

/** Thrown, with no network call, when an automation's data source is not on this workspace yet. */
export class NotSetUpError extends Error {}

export const ANALYSIS_NOT_SET_UP = 'Playbook analysis is not set up on this workspace yet.'
export const REFINE_NOT_SET_UP = 'Edit with AI is not set up on this workspace yet.'

export const isAnalysisSetUp = Boolean(ANALYSE_PLAYBOOK_DOCUMENT.id)
export const isRefineSetUp = Boolean(REFINE_PLAYBOOK_CLAUSE.id)

// ─── What the analysis answers ──────────────────────────────────────────────

export interface AnalysisPosition {
  label?: string
  updatedClauseText?: string
  diffHtml?: string
}

/** One clause of the analysis reply. Every field may be missing: a model writes them. */
export interface AnalysisIssue {
  provision?: string
  clauseText?: string
  updatedClauseText?: string
  rationale?: string
  /** accept, counter, reject or not_available. */
  recommendation?: string
  classification?: 'baseline' | 'fallback' | 'redline' | 'missing' | (string & {})
  positions?: AnalysisPosition[]
}

type AnalyseReply = AutomationOutcome & { issue?: unknown; playbookName?: unknown }

/** The clauses in an analysis reply. */
export function selectIssues(reply: unknown): AnalysisIssue[] {
  const issues = (reply as { issue?: unknown } | null)?.issue
  return Array.isArray(issues) ? (issues as AnalysisIssue[]) : []
}

/**
 * True when the analysis answered with a playbook name instead of a review. It does that when it
 * reads no playbook id, so no clause will follow.
 */
export function selectAskedForPlaybook(reply: unknown): boolean {
  return typeof (reply as { playbookName?: unknown } | null)?.playbookName === 'string'
}

/** The playbook the analysis recommends for the saved document, when called with none. */
export function selectRecommendedName(reply: unknown): string | undefined {
  const name = (reply as { playbookName?: unknown } | null)?.playbookName
  return typeof name === 'string' && name.trim() ? name.trim() : undefined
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

// ─── The open document, saved where the analysis reads it ───────────────────

export interface OpenDocument {
  documentText: string
  trackedChanges: unknown[]
}

// the SINGLE read answers the row bare under `response`, or nothing at all
function readSingleRow(envelope: unknown): FlatRecord | undefined {
  const row = (envelope as { response?: unknown } | null)?.response
  if (!row || typeof row !== 'object' || Array.isArray(row)) return undefined
  const { id, properties } = row as { id?: unknown; properties?: unknown }
  if (typeof id !== 'string' || !id) return undefined
  const fields = properties && typeof properties === 'object' ? (properties as Record<string, unknown>) : {}
  return { ...fields, id }
}

/**
 * Writes the open document into the one row the analysis reads, creating the row if there is none.
 * It must land before the analysis runs.
 */
export function useSaveDocument() {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const create = useCreateRecord<FlatRecord>(DOCUMENT_OBJECT)

  return useCallback(
    async (document: OpenDocument) => {
      const envelope = await mutateAsync({
        data: {
          id: FETCH_ONE.id,
          context: FETCH_ONE.context,
          inputs: { ...FETCH_ONE.storedInputs, object_type: DOCUMENT_OBJECT, triggerInputCondition: {} },
        },
      })
      // a new row starts with the text only: the checked create would refuse the tracked changes
      const recordId = readSingleRow(envelope)?.id ?? (await create({ documentText: document.documentText }))?.id
      if (!recordId) throw new Error('The document could not be saved for the analysis.')
      await mutateAsync({
        data: {
          id: SAVE_DOCUMENT.id,
          context: SAVE_DOCUMENT.context,
          inputs: {
            ...SAVE_DOCUMENT.storedInputs,
            recordId,
            updateFields: [
              { fieldName: 'properties.documentText', actionType: 'SET', setValue: document.documentText },
              { fieldName: 'properties.trackedChanges', actionType: 'SET', setValue: document.trackedChanges },
            ],
          },
        },
      })
    },
    [mutateAsync, create],
  )
}

// ─── The two automations ────────────────────────────────────────────────────

type AnalyseInput = { documentText: string; trackedChanges: unknown[]; artifactsId: string }

/**
 * Runs the playbook analysis on the open document. `analyse` scores it against one playbook;
 * `recommend` asks which playbook fits it best. Both save the document first.
 */
export function useAnalysePlaybook() {
  const { call } = useCallable<AnalyseReply, Partial<AnalyseInput>>(
    ANALYSE_PLAYBOOK_DOCUMENT,
    'The playbook analysis did not run.',
  )
  const saveDocument = useSaveDocument()

  const analyse = useCallback(
    async (document: OpenDocument, artifactId: string): Promise<AnalysisIssue[]> => {
      if (!ANALYSE_PLAYBOOK_DOCUMENT.id) throw new NotSetUpError(ANALYSIS_NOT_SET_UP)
      await saveDocument(document)
      const reply = await call({
        documentText: document.documentText,
        trackedChanges: document.trackedChanges,
        artifactsId: artifactId,
      })
      if (selectAskedForPlaybook(reply)) {
        throw new Error('The analysis did not receive the playbook. Run it again.')
      }
      return selectIssues(reply)
    },
    [call, saveDocument],
  )

  const recommend = useCallback(
    async (document: OpenDocument): Promise<string | undefined> => {
      if (!ANALYSE_PLAYBOOK_DOCUMENT.id) throw new NotSetUpError(ANALYSIS_NOT_SET_UP)
      await saveDocument(document)
      return selectRecommendedName(await call({}))
    },
    [call, saveDocument],
  )

  return { analyse, recommend }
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
