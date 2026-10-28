// The intake automations the app calls, one wrapper each.
//
// LB-72: Intake writes go to the agent team's "Legal Intake | …" and "Legal Document | …"
// automations on the `legal_*` objects. The playbook import from EB (the last wrapper here)
// is unchanged and still calls our own automation.
//
// They follow the same rules as ./playbookActions.ts and ./reviewActions.ts, measured
// against a live dataSource:
//
//   1. `context` and `storedInputs` go on the wire WHOLE. An `inputs` short of
//      version / runtimeConnections / synchronous is refused with
//      `forbidden datasource : invalid input`, an error that names no field.
//   2. `parameters` REPLACES the stored `{{ }}` templates. A spread that leaves them
//      is not refused — the automation runs on the literal string `"{{id}}"` and fails
//      somewhere downstream, far from here. Only the fields we have are sent.
//
// THE LEGAL AUTOMATIONS DO NOT SAY NO WITH `success: false`. Each one says it its own way,
// always with an HTTP 200, so the SDK's own `success:false` check never fires:
//
//   * Create Request — `{id, number, request, documentCount, warnings, error}`: a non-empty
//     `error` is the refusal ("busy", "Before it can go to legal: …").
//   * Update Field   — `{ok, errors[], request}`: `ok: false`, the reasons in `errors`.
//   * Add Note       — `{ok, error, activity}`.
//   * Document Add   — `{ok, error, documentId, versionN, artifactId, title}`.
//
// So the outcome is decided here, once per automation, and thrown with the automation's
// own words. A component's `catch` reads it with `failureMessage` from './playbookActions'
// (re-exported by '@/data'), which also keeps a failed CALL's raw `[UAFetchError] … : [id]`
// line out of the toast.
//
// Each value goes in its DECLARED type: `urgent` a boolean, `received` an integer, `route`
// / `file` / `counterparty` objects, `templateIds` an array. Never `String(n)`.
//
// WHO ACTS is the signed-in user: every Legal automation reads the caller's userId /
// userName / userEmail from the platform. Nothing here passes an actor.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { useUppy } from '@unifyapps/app-builder-sdk/hooks/upload'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'

import {
  IMPORT_PLAYBOOKS_FROM_EB,
  LEGAL_ADD_NOTE,
  LEGAL_CREATE_REQUEST,
  LEGAL_DOCUMENT_ADD,
  LEGAL_UPDATE_FIELD,
} from './callables'

// The page every one of this app's callable dataSources is anchored to. Read off
// the dataSource itself (`interfacePageId: e_global_app-7d0745e1e831`), NOT from
// the automation-integration skill, whose example spells it `global-page-of-<id>`
// — that form is wrong for this app, and the platform's own answer is the one
// that has to match. Derived from the app id rather than pasted: a literal slug
// names whichever app it was copied from.
const PAGE_SLUG = `e_global_${import.meta.env.VITE_APPLICATION_ID}`

const internals = () =>
  ({ m: 'BUILDER', s: PAGE_SLUG, c: 'PLATFORM', p: 'browser' }) as const

/** The response of a call, or `{}` — the automation's output IS `envelope.response`. */
const responseOf = <T>(envelope: unknown): T =>
  ((envelope as { response?: T } | null)?.response ?? {}) as T

/** Drops the keys left undefined, so a template is never replaced by an empty value. */
function only(values: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined))
}

// ─── Legal Intake | Create Request ───────────────────────────────────────────

/**
 * What the screen decided by Settings › Routing rules (OBJ_lb_routing_rule) and hands to
 * Create Request. With `rule` set, the automation takes this as given and does not route
 * the request by its own rules — so a "nothing fits" answer still carries a rule name.
 */
export interface LegalRoute {
  rule: string
  /** the person who has it, by NAME — the automation stores `assigneeName` */
  assigneeName?: string
  handling: 'ai' | 'ai_then_lawyer' | 'lawyer'
  /** working days; absent means the settings' `defaultDueIn` */
  dueIn?: number
  /** the activity line that explains the routing */
  say?: string
  /** true when no rule fitted */
  fell?: boolean
}

/** A file as Legal automations take it: the platform file descriptor of an upload. */
export interface LegalFile {
  name: string
  source: string
  sourceType: 'URL' | 'CLOUD_STORAGE'
  fileType?: string
  mimeType?: string
  size?: number
  url?: string
}

export interface CreateRequestResult {
  /** the new legal_request row id */
  id?: string
  /** the human key, `RQ-<n>` — the request page is routed on it */
  number?: string
  documentCount?: number
  warnings?: string[]
  error?: string
  request?: Record<string, unknown>
}

/**
 * Submit a new request through Legal Intake | Create Request.
 *
 * `type` is the LABEL the legal object stores (`NDA`, `Contract review`); convert a code
 * with `requestTypeLabel` first. The submitter is the signed-in user. Files and templates
 * are NOT sent here: the screen adds each one with `useAddLegalDocument` afterwards, so a
 * document that fails is reported instead of being dropped inside this automation.
 */
export function useCreateRequest() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const createRequest = useCallback(
    async (input: {
      title: string
      /** a LABEL: NDA | Contract review | Drafting | Advice | Termination | Privacy | Signature */
      type?: string
      detail?: string
      team?: string
      /** slack | teams | outlook | gmail | jira | servicenow | salesforce | form | manual | chat */
      source?: string
      where?: string
      paper?: 'ours' | 'theirs'
      counterpartyName?: string
      address?: string
      dealName?: string
      urgent?: boolean
      route?: LegalRoute
      /** submit this draft instead of making a new request */
      requestId?: string
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_CREATE_REQUEST.context,
          id: LEGAL_CREATE_REQUEST.id,
          inputs: {
            ...LEGAL_CREATE_REQUEST.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({
                title: input.title,
                type: input.type,
                detail: input.detail,
                team: input.team,
                source: input.source,
                where: input.where,
                paper: input.paper,
                counterpartyName: input.counterpartyName,
                address: input.address,
                dealName: input.dealName,
                // boolean on the automation side — never String(b)
                urgent: input.urgent,
                // an object on the automation side — never JSON.stringify'd
                route: input.route,
                requestId: input.requestId,
              }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<CreateRequestResult>(envelope)
      if (result.error) {
        throw new Error(
          result.error === 'busy'
            ? (result.warnings?.[0] ?? 'Other requests took the next numbers first. Submit again.')
            : result.error,
        )
      }
      if (!result.number) throw new Error('The request was not given a number. Try again.')
      return result
    },
    [mutateAsync],
  )

  return { createRequest, isPending, error, reset }
}

// ─── Legal Intake | Update Field ─────────────────────────────────────────────

/** The fields Update Field changes. `removed: true` is the soft delete. */
export type LegalField =
  | 'title'
  | 'status'
  | 'stage'
  | 'assignee'
  | 'urgent'
  | 'due'
  | 'followers'
  | 'waitingOn'
  | 'paper'
  | 'type'
  | 'removed'

export interface UpdateFieldResult {
  ok?: boolean
  errors?: string[]
  request?: Record<string, unknown>
}

/**
 * Change one field of a request (Legal Intake | Update Field). It writes the Activity line
 * and keeps status and stage consistent itself.
 *
 *   * `status` takes a LEGAL status key — map a UI status with `toLegalStatus`.
 *   * `assignee` takes a platform USER id, with `name`; an empty value with a `name`
 *     assigns by name only (someone with no user yet); empty with no name unassigns.
 *   * `force: true` marks a request done with unsigned documents.
 */
export function useUpdateRequestField() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const updateField = useCallback(
    async (input: {
      /** the legal_request row id */
      id: string
      field: LegalField
      value: unknown
      name?: string
      force?: boolean
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_UPDATE_FIELD.context,
          id: LEGAL_UPDATE_FIELD.id,
          inputs: {
            ...LEGAL_UPDATE_FIELD.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({
                id: input.id,
                field: input.field,
                value: input.value,
                name: input.name,
                force: input.force,
              }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<UpdateFieldResult>(envelope)
      if (result.ok === false) {
        throw new Error(result.errors?.filter(Boolean).join('; ') || 'This request could not be changed.')
      }
      return result
    },
    [mutateAsync],
  )

  return { updateField, isPending, error, reset }
}

// ─── Legal Intake | Add Note ─────────────────────────────────────────────────

export interface AddNoteResult {
  ok?: boolean
  error?: string
  /** the activity row it wrote — `internal: false` for a reply the requester sees */
  activity?: { ev?: string; internal?: boolean; what?: string; at?: number }
}

/**
 * Say something on a request (Legal Intake | Add Note): a `reply` goes to the person who
 * asked, a `note` stays inside legal. Those are the only two kinds the automation knows.
 */
export function useAddRequestNote() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const addNote = useCallback(
    async (input: {
      /** the legal_request row id */
      id: string
      kind: 'reply' | 'note'
      text: string
      to?: string
      via?: string
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_ADD_NOTE.context,
          id: LEGAL_ADD_NOTE.id,
          inputs: {
            ...LEGAL_ADD_NOTE.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({
                id: input.id,
                kind: input.kind,
                text: input.text,
                to: input.to,
                via: input.via,
              }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<AddNoteResult>(envelope)
      if (result.ok === false) throw new Error(result.error || 'This could not be posted.')
      return result
    },
    [mutateAsync],
  )

  return { addNote, isPending, error, reset }
}

// ─── Legal Document | Add ────────────────────────────────────────────────────

export interface AddDocumentResult {
  ok?: boolean
  error?: string
  documentId?: string
  versionN?: number
  title?: string
}

/**
 * Add a document to a request, or a new version to a document (Legal Document | Add):
 * their file (`file`, `whose: 'theirs'`), or a template's first draft (`templateKey`,
 * `whose: 'clavia'`).
 *
 * KNOWN TODAY (LB-70): this fails before any write, because its call to Legal Document |
 * Doc API answers 404. It comes back as `ok: false` with that reason, which this throws —
 * the screen must show it, never a success.
 */
export function useAddLegalDocument() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const addDocument = useCallback(
    async (input: {
      requestId?: string
      documentId?: string
      file?: LegalFile
      templateKey?: string
      whose: 'ours' | 'theirs' | 'clavia'
      name?: string
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DOCUMENT_ADD.context,
          id: LEGAL_DOCUMENT_ADD.id,
          inputs: {
            ...LEGAL_DOCUMENT_ADD.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({
                requestId: input.requestId,
                documentId: input.documentId,
                file: input.file,
                templateKey: input.templateKey,
                whose: input.whose,
                name: input.name,
              }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<AddDocumentResult>(envelope)
      if (result.ok === false || (result.error && !result.documentId)) {
        throw new Error(result.error || 'This document could not be added.')
      }
      return result
    },
    [mutateAsync],
  )

  return { addDocument, isPending, error, reset }
}

// ─── Files for Legal Document | Add ──────────────────────────────────────────

/**
 * Who may read an intake upload: users of this app. A request's paper is not for the
 * public link a PUBLIC upload would give it.
 */
const INTAKE_FILE_SCOPE = 'APPLICATION' as const

/**
 * The uploader for one intake surface (the request form, a request's Documents tab).
 * Uploads start the moment files are added; `addFiles` resolves when every one settled.
 */
export function useIntakeUpload(referenceId: string) {
  return useUppy({
    referenceId,
    accessScope: INTAKE_FILE_SCOPE,
    allowedFileTypes: ['.docx', '.doc', '.pdf', '.rtf', '.txt', '.odt'],
    maxFileSize: 25 * 1024 * 1024,
  })
}

/**
 * A finished upload as the file descriptor Legal automations read (`source` +
 * `sourceType`). `key` comes back only from S3 multipart; without it — or for a PUBLIC
 * file — the URL is the source.
 */
export function toLegalFile(file: UploadedFile): LegalFile {
  if (file.status !== 'success' || !file.url) {
    throw new Error(file.error ?? 'The upload did not finish.')
  }
  const byUrl = !file.key || (INTAKE_FILE_SCOPE as string) === 'PUBLIC'
  return {
    name: file.name,
    url: file.url,
    source: byUrl ? file.url : file.key!,
    sourceType: byUrl ? 'URL' : 'CLOUD_STORAGE',
    fileType: file.name.split('.').pop()?.toLowerCase() ?? '',
    mimeType: file.type,
    size: file.size,
  }
}

export type { UploadedFile }

// ─── The playbook import from EB (unchanged, our own automation) ─────────────

type AutomationOutcome = {
  success?: boolean
  message?: string
  actor_member_key?: string
}

export type ImportedPlaybook = {
  artifact_id: string
  playbook_key: string
  name: string
  clauses: number
  updated: boolean
}

export type SkippedPlaybook = {
  artifact_id: string
  reason: string
}

export type ImportFromEbResult = AutomationOutcome & {
  imported?: ImportedPlaybook[]
  skipped?: SkippedPlaybook[]
}

/** The success-convention outcome check, for our own automation above. */
function unwrap<T extends AutomationOutcome>(envelope: unknown, fallback: string): T {
  const result = responseOf<T>(envelope)
  if (result.success === false) {
    throw new Error(result.message || fallback)
  }
  return result
}


/**
 * Import playbooks from Enterprise Builder artifacts.
 *
 * `skipped` is NOT a failure: an artifact the import could not read comes back with its
 * `reason`, beside everything that did land in `imported`. A screen that reports only
 * `imported.length` tells half the story.
 */
export function useImportPlaybooksFromEb() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const importFromEb = useCallback(
    async (input: { artifactIds: string[]; ownerMemberKey?: string; keyPrefix?: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: IMPORT_PLAYBOOKS_FROM_EB.context,
          id: IMPORT_PLAYBOOKS_FROM_EB.id,
          inputs: {
            ...IMPORT_PLAYBOOKS_FROM_EB.storedInputs,
            parameters: {
              __internals__: internals(),
              // an array of strings on the automation side — never joined into one
              artifact_ids: input.artifactIds,
              owner_member_key: input.ownerMemberKey,
              key_prefix: input.keyPrefix,
            },
          },
          options: {},
        },
      })
      return unwrap<ImportFromEbResult>(envelope, 'These playbooks could not be imported.')
    },
    [mutateAsync],
  )

  return { importFromEb, isPending, error, reset }
}
