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
//   * Change Comment — `{ok, error, comment, commentId}`: `ok: false`, the reason in the
//     SINGULAR `error`. `comment` and `commentId` come back on a successful `op: 'add'` and
//     on no other op — read off the automation's four return statements, not guessed.
//
// So the outcome is decided here, once per automation, and thrown with the automation's
// own words. A component's `catch` reads it with `failureMessage` from './callable'
// (re-exported by '@/data'), which also keeps a failed CALL's raw `[UAFetchError] … : [id]`
// line out of the toast.
//
// Each value goes in its DECLARED type: `urgent` a boolean, `received` an integer, `route`
// / `file` / `counterparty` objects, `templateIds` an array. Never `String(n)`.
//
// WHO ACTS is the signed-in user: every Legal automation reads the caller's userId /
// userName / userEmail from the platform. Nothing here passes an actor.

import { useCallback, useMemo } from 'react'
import { useExecuteWorkflowNode, useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { useUppy } from '@unifyapps/app-builder-sdk/hooks/upload'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'

import type {
  ImportPlaybooksFromEbInput,
  LegalAddNoteInput,
  ChannelRoom,
  LegalChangeCommentInput,
  LegalChangeCommentResult,
  LegalCreateRequestInput,
  LegalDocumentAddInput,
  LegalDeleteRequestResult,
  LegalRefreshSummaryResult,
  LegalRequestSummary,
  LegalRequestSummaryResult,
  LegalDocumentChangeInput,
  LegalDocumentChangeResult,
  LegalDocumentCompareInput,
  LegalDocumentCompareResult,
  LegalUpdateFieldName,
  LegalDocumentDocApiInput,
  LegalDocumentDocApiResult,
  LegalDocumentRecordEditInput,
  LegalDocumentRecordEditResult,
  LegalDocumentApprovalInput,
  LegalDocumentApprovalResult,
} from './automationTypes'
import type { LegalFileRef, LegalPerson } from './intakeRecords'
import { restartCalls, restartHalfDone, type PendingAsk } from './restartApproval'
import {
  IMPORT_PLAYBOOKS_FROM_EB,
  LEGAL_ADD_NOTE,
  LEGAL_CHANGE_COMMENT,
  LEGAL_CHANGE_DEAL_TEAM,
  LEGAL_CHANNEL_ROOM,
  LEGAL_CREATE_REQUEST_GATED,
  LEGAL_DOCUMENT_ADD,
  LEGAL_DOCUMENT_DOC_API,
  LEGAL_DOCUMENT_RECORD_EDIT,
  LEGAL_DOCUMENT_APPROVAL,
  LEGAL_DELETE_REQUEST,
  LEGAL_REFRESH_SUMMARY,
  LEGAL_INTAKE_REQUEST_SUMMARY,
  LEGAL_DOCUMENT_CHANGE,
  LEGAL_EMAIL_CREATE,
  LEGAL_EMAIL_REPLY_TO_VERSION,
  LEGAL_ROUTE_REQUEST,
  LEGAL_UPDATE_FIELD,
  LEGAL_SHAREPOINT,
  LEGAL_WORD_COMMENTS,
  LEGAL_INTAKE_UPDATE_DRAFT,
  LEGAL_LIFT_OUT_JOINED_ASK,
} from './callables'
import { type AutomationOutcome, type CallableBinding, failureMessage, internals, useCallable } from './callable'
import { cardEditFields, cardEditRefusal, type UpdateDraftResult } from './draftCardEdit'
import { DOCX_FILE_TYPES, docxRefusal, isDocx } from './docxOnly'
import { ENTITY } from './bindings'
import { COMPARE_BINDING } from './compareBinding'
import { PRESENCE_BINDING, WORD_CLASH_BINDING, type PresenceResult, type WordClashResult } from './liveSync'
import { readsFrom } from '@/lib/data'

/** The response of a call, or `{}` — the automation's output IS `envelope.response`. */
const responseOf = <T>(envelope: unknown): T =>
  ((envelope as { response?: T } | null)?.response ?? {}) as T

/**
 * Whether a write's answer is NOT a plain success (LB-342). Legal Intake | Add Note and Legal
 * Document | Add both answer `ok: true` on every success path and `ok: false` with an `error` on
 * every refusal, so an answer with no `ok` at all — `{}` from `responseOf` for an envelope it
 * could not read — is not taken as success (rule-differs:screen.request-page.not-ok-answer).
 */
export const notOk = (result: { ok?: unknown }): boolean => result.ok !== true

/** Drops the keys left undefined, so a template is never replaced by an empty value. */
function only(values: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined))
}

// ─── Legal Intake | Create Request ───────────────────────────────────────────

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
  /** The contract declares this an INTEGER. TypeScript has no integer type, so `number`
   *  is the correct reading of it — do not "fix" this to something narrower. */
  documentCount?: number
  warnings?: string[]
  error?: string
  request?: Record<string, unknown>
  /**
   * How the server routed it (LB-113): `Legal Intake | Route Request`'s own answer. The
   * gated wrapper runs it on every submission, after the row exists, so the screen no longer
   * decides or sends a route. `fell: true` with `ruleName` "No routing rule fits" is a real
   * outcome, not a failure.
   */
  route?: RouteRequestResult
  /**
   * LB-561: what became of each paper sent with the submit (`papers`), in the order sent: the
   * document it made, or the reason it did not go. Absent when the run did not take the papers
   * (a server from before), and the form then adds them one by one as before.
   */
  papers?: { name?: string; documentId?: string; error?: string }[]
  /**
   * Present only on a submission that broke part way (LB-93): what the run took back — the
   * request it made (or the draft it put back), its thread lines, its documents, and
   * whether its number was given back. `error` then says the submission failed.
   */
  undo?: {
    requestId?: string
    number?: string
    request?: 'deleted' | 'restored' | 'not found'
    activities?: number
    documents?: number
    numberReleased?: boolean
  }
}

/**
 * Create Request's parameters as the automation declares them (`LegalCreateRequestInput`),
 * RELAXED on the two fields this wrapper's public input keeps as `string`.
 *
 * `type` is the legal LABEL and reaches here from `toLegalType`, which answers
 * `string | undefined` — a code it does not know passes straight through. `source` is
 * `string` on the public input too. Narrowing either would be a breaking change to a
 * working screen for no runtime win, so they stay wide HERE and only here: every other
 * field below is checked against the automation's own declared type, which is the point
 * of LB-55. `LegalRequestType` and `LegalSource` in ./automationTypes name the real sets.
 */
type CreateRequestParams = Omit<LegalCreateRequestInput, 'type' | 'source'> & {
  type?: string
  source?: string
  papers?: SubmitPaper[]
}

/**
 * A paper the asker sends with the submit (LB-561, legal-document.add.k.asker-still-submitting):
 * a template's first draft, or their own file. The submit run adds it in the run that makes the
 * request, so the asker never calls `Legal Document | Add` (which refuses them after the submit,
 * legal-document.add.r.who-may-add); `name` is how the dialog names it in a failure.
 */
export type SubmitPaper =
  | { templateKey: string; whose: 'clavia'; name: string }
  | { file: LegalFile; whose: 'theirs'; name: string }

/**
 * Submit a new request.
 *
 * THIS CALLS THE GATED WRAPPER, NOT `Legal Intake | Create Request` (LB-108).
 * `Legal Intake | Create Request (gated)` (`6ae307518ca2527ac1dab5bb`) resolves the signed-in
 * member, refuses a caller with no member row, and only then calls the real Create Request
 * with every parameter forwarded untouched.
 *
 * Why a wrapper and not a gate inside the automation: `Legal Intake | Create Request` is
 * `not-round-trippable` — `open_workflow` refuses it over
 * `variable_by_unifyapps_create_variables`, so its 35 nodes cannot be read as code, and
 * saving any reconstruction would destroy the parts that cannot be read. The wrapper was the
 * only way to gate it without editing it. LB-108 tracks getting the gate inside, which is
 * the real fix.
 *
 * The wrapper passes `id`, `number`, `documentCount`, `warnings`, `error` and `request`
 * back, and refuses the same way Create Request does — with a non-empty `error` and no `ok`
 * key — so the `if (result.error)` below reads both the wrapper's refusal and the inner
 * automation's own.
 *
 * ROUTING IS THE SERVER'S (LB-113). No `route` is sent: the wrapper runs
 * `Legal Intake | Route Request` on the new row and answers its result as `route`, so the
 * form and every other caller get the same routing by Settings › Routing rules.
 *
 * A BROKEN RUN LEAVES NOTHING (LB-93). When a step fails after something is stored, the
 * wrapper takes back what that run wrote and answers `error` ("The submission failed, so
 * nothing was kept: …") with `undo` saying what it removed; that `error` throws below like
 * any other refusal, so the screen tells the person it failed.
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
      /** left out only when submitting a draft (`requestId`), which already has one */
      title?: string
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
      /** submit this draft instead of making a new request */
      requestId?: string
      /** the asker's papers, added by the submit run itself (LB-561) */
      papers?: SubmitPaper[]
    }) => {
      // Typed as the automation's own parameters, then spread, so `__internals__` stays
      // out of the type — and so a value in the wrong type is a compile error here.
      const params: CreateRequestParams = {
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
        requestId: input.requestId,
        papers: input.papers?.length ? input.papers : undefined,
      }
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_CREATE_REQUEST_GATED.context,
          id: LEGAL_CREATE_REQUEST_GATED.id,
          inputs: {
            ...LEGAL_CREATE_REQUEST_GATED.storedInputs,
            parameters: {
              __internals__: internals(),
              // `only` still drops the keys left undefined, so a stored `{{ }}` template
              // is never replaced by an empty value.
              ...only(params),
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

/**
 * The fields Update Field changes.
 *
 * THIS WAS THE WHOLE OF THE "BACKEND BLOCKER" ON THE DETAILS TAB (LB-135). Eleven names were
 * listed here while the automation has always accepted twenty, and `LegalUpdateFieldName` in
 * automationTypes.ts has always declared all twenty — so the contract was never the limit,
 * this alias was. Counterparty and deal fields read as impossible to write because the hook
 * would not type them, not because anything refused them.
 *
 * It is now that union, so the two cannot drift again. `removed: true` is the SOFT delete and
 * nothing in the app sends it: the real delete is `useDeleteRequest`
 * (dec.2026-10-28.delete-is-a-hard-delete).
 */
export type LegalField = LegalUpdateFieldName

export interface UpdateFieldResult {
  ok?: boolean
  errors?: string[]
  request?: Record<string, unknown>
  // NO `masked` / `maskError` (LB-95). Nothing is masked (pm:answers.md:36 "nothing is masked
  // at all"), so a move into Done reports nothing about masking and the screen says nothing.
}

/**
 * Change one field of a request (Legal Intake | Update Field). It writes the Activity line
 * and keeps status and stage consistent itself.
 *
 *   * `status` takes a LEGAL status key — map a UI status with `toLegalStatus`.
 *   * `assignee` takes a platform USER id, with `name`; an empty value with a `name`
 *     assigns by name only (someone with no user yet); empty with no name unassigns.
 *   * `force: true` marks a request done with unsigned documents.
 *
 * LB-55 — WHY `value` IS STILL `unknown` HERE, DELIBERATELY.
 *
 * `LegalUpdateFieldInput` in ./automationTypes models this automation properly: a
 * discriminated union on `field`, so `{ field: 'stage', value: '2' }` would not compile.
 * That is worth having — `stage` is the one field whose body reads
 * `int i = (value instanceof Number) ? value as int : -1`, so a numeric string fails
 * every time, with a 500 that typechecks and builds green.
 *
 * It is NOT adopted as this wrapper's public input, because `value: unknown` cannot be
 * narrowed to the union and the one caller that would break is real:
 * `useStatusMove` in clavia/intake/common.tsx passes `value: toLegalStatus(status)`, and
 * `toLegalStatus` answers `string | undefined` (an unmapped code passes through), which is
 * not assignable to `LegalStatus`. Taking the union here would turn a working status move
 * into a build error.
 *
 * What it would take: give `toLegalStatus` a `LegalStatus` return type (it would then have
 * to decide what an unmapped code becomes rather than passing it on), then swap this
 * `input` for `LegalUpdateFieldInput`. Both call sites in common.tsx already pass a
 * literal `field`, so nothing else stands in the way.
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
      /** What the screen saw before this change (the stored status key or stage index).
       *  Sent, the automation refuses when the stored value moved meanwhile, instead of
       *  writing over it (LB-88 r.refuses-when-the-status-moved-under-it, LB-127). */
      expected?: unknown
      /** A cancel with signature requests out: the person agreed that Update Field voids each
       *  live one first (legal-request.r.cancelling-asks-first-then-voids-every-live-envelope).
       *  Without it, Update Field asks instead of cancelling. */
      confirmed?: boolean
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
                expected: input.expected,
                confirmed: input.confirmed,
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
  /**
   * The activity row it wrote — `internal: false` for a reply the requester sees.
   *
   * `ev`, `internal`, `what`, `at`, `requestId`, `who` and `mentions` are written on
   * every path; `to`, `via`, `ref` and `attachments` only when the note carried them.
   * This used to name the first four alone, so a screen reading `activity.who` had to
   * cast something the automation had been returning all along.
   */
  activity?: {
    ev?: string
    internal?: boolean
    what?: string
    /** epoch milliseconds */
    at?: number
    requestId?: string
    /** the author — Clavia on behalf of the caller when an agent posted it */
    who?: LegalPerson
    mentions?: LegalPerson[]
    /** `kind: 'reply'` only */
    to?: string
    /** `kind: 'reply'` only */
    via?: string
    /** only when a `docId` was given */
    ref?: { docId?: string; v?: number }
    attachments?: LegalFileRef[]
  }
  /**
   * How the message went out to the request's channel thread (LB-953), when it was one that
   * goes out: `held` means it waits for legal to confirm the room, and `room` says who is there.
   */
  delivery?: { status?: 'sent' | 'failed' | 'busy' | 'skipped' | 'held'; error?: string; app?: string; room?: ChannelRoom }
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
      /** left off for an answer to a line (`replyTo`): the reply takes that line's visibility */
      kind?: 'reply' | 'note'
      text: string
      to?: string
      via?: string
      /**
       * The people the note names, each an id and a name
       * (`dec.2026-10-31.a-mention-is-an-id-and-a-name`). The automation has always accepted
       * these and drops an entry with neither half; until LB-96 nothing here could send them.
       * The names are in `text` as well, which is where the thread reads them from.
       */
      mentions?: { userId?: string; name?: string }[]
      /** the document version the note is on: a comment on an uploaded version */
      ref?: { docId: string; v: number }
      /**
       * The line this answers (LB-318, Add Note v6): a person a note named replying to it from
       * their requester view. The run refuses it unless that line names them.
       */
      replyTo?: string
      /**
       * Legal saw who is in the channel and pressed the confirm (LB-953). Without it Send Reply
       * To Channel holds a message to the asker whenever anybody in the room is outside the
       * request, and answers `delivery.status: 'held'`.
       */
      roomConfirmed?: boolean
    }) => {
      // The automation's own parameters, typed, then spread — `__internals__` is added
      // below and so is deliberately not part of this type.
      const params: LegalAddNoteInput = {
        id: input.id,
        kind: input.kind,
        text: input.text,
        to: input.to,
        via: input.via,
        // An empty list is left off rather than sent, so a note that names nobody writes
        // nothing to the field.
        mentions: input.mentions?.length ? input.mentions : undefined,
        ref: input.ref,
        replyTo: input.replyTo,
        roomConfirmed: input.roomConfirmed || undefined,
      }
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_ADD_NOTE.context,
          id: LEGAL_ADD_NOTE.id,
          inputs: {
            ...LEGAL_ADD_NOTE.storedInputs,
            parameters: {
              __internals__: internals(),
              // `only` still drops the keys left undefined.
              ...only(params),
            },
          },
          options: {},
        },
      })
      const result = responseOf<AddNoteResult>(envelope)
      if (notOk(result)) throw new Error(result.error || 'This could not be posted.')
      return result
    },
    [mutateAsync],
  )

  return { addNote, isPending, error, reset }
}

// ─── Legal Intake | Channel Room (gated) ─────────────────────────────────────

/**
 * Who is in the channel thread a message to the asker goes out to (LB-953,
 * legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room). Read
 * fresh each time it is asked for (`enabled`), never kept on the request: the channel's members
 * change, and the book reads them "when the composer opens".
 */
export function useChannelRoom(requestId: string | undefined, enabled: boolean): {
  room: ChannelRoom | undefined
  loading: boolean
  /** the read itself failed (not a refusal) */
  failed: string | undefined
} {
  const request = useMemo(
    () => ({
      id: LEGAL_CHANNEL_ROOM.id,
      context: LEGAL_CHANNEL_ROOM.context,
      inputs: { ...LEGAL_CHANNEL_ROOM.storedInputs, parameters: { __internals__: internals(), requestId: requestId ?? '' } },
    }),
    [requestId],
  )
  const { data, isFetching, error } = useExecuteWorkflowNode(request, {
    query: { enabled: enabled && !!requestId, retry: false, staleTime: 0, gcTime: 0 },
  })
  const room = useMemo(() => (data ? responseOf<ChannelRoom>(data) : undefined), [data])
  const failed = error ? failureMessage(error, 'Who is in the channel could not be read.') : undefined
  // A read kept from an earlier message is never shown as this one's: while the fresh read is on
  // its way (`isFetching`, a re-read of cached data included) the room is loading, and with the
  // composer closed there is no room at all.
  if (!enabled) return { room: undefined, loading: false, failed: undefined }
  return { room: isFetching ? undefined : room, loading: isFetching, failed: isFetching ? undefined : failed }
}

// ─── Legal Document | Add ────────────────────────────────────────────────────

export interface AddDocumentResult {
  ok?: boolean
  error?: string
  documentId?: string
  /** The contract declares this an INTEGER. TypeScript has no integer type, so `number`
   *  is the correct reading of it — do not "fix" this to something narrower. */
  versionN?: number
  /** The stored artifact of the version it wrote. A declared `string` output, and named
   *  in this file's header all along; it was missing from this type. */
  artifactId?: string
  title?: string
}

/**
 * Document Add's parameters as the automation declares them
 * (`LegalDocumentAddInput`), RELAXED on `templateKey`.
 *
 * The automation matches `templateKey` against `legal_template.properties_key`, a closed
 * set modelled as `LegalTemplateKey`. But RequestForm passes `t.id` — a template row id
 * read at runtime — so no literal union can hold here, and a key it does not know is not
 * rejected anyway: it finds no row and fails later with the misleading
 * `'nothing to add: give templateKey or file'`. Wide here, checked everywhere else.
 */
type AddDocumentParams = Omit<LegalDocumentAddInput, 'templateKey'> & {
  templateKey?: string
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
      // LB-192: only a Word .docx is added, as a document or as a version. The screens refuse
      // before uploading; this stops any other caller of the hook before the call, with the
      // same words the server refuses with.
      if (input.file && !isDocx(input.file.name)) throw new Error(docxRefusal([input.file.name ?? 'This file']))
      // The automation's own parameters, typed, then spread — `__internals__` is added
      // below and so is deliberately not part of this type.
      const params: AddDocumentParams = {
        requestId: input.requestId,
        documentId: input.documentId,
        file: input.file,
        templateKey: input.templateKey,
        whose: input.whose,
        name: input.name,
      }
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DOCUMENT_ADD.context,
          id: LEGAL_DOCUMENT_ADD.id,
          inputs: {
            ...LEGAL_DOCUMENT_ADD.storedInputs,
            parameters: {
              __internals__: internals(),
              // `only` still drops the keys left undefined.
              ...only(params),
            },
          },
          options: {},
        },
      })
      const result = responseOf<AddDocumentResult>(envelope)
      if (notOk(result) || (result.error && !result.documentId)) {
        throw new Error(result.error || 'This document could not be added.')
      }
      return result
    },
    [mutateAsync],
  )

  return { addDocument, isPending, error, reset }
}

/**
 * The parameters of `Legal Document | Add` `op: "ownDoc"` (PM ruling 2 of 2026-11-09, PR #496):
 * give the version at `version` (its place in the document's stored list, from 1, as the
 * automation reads `versions[version - 1]`) its own editable doc when it has none, made from its
 * own words as they read today. Nothing else is added or changed, and a version that already has
 * one answers it as it is, so the call is safe to repeat.
 */
export const ownDocCall = (documentId: string, version: number) => ({ op: 'ownDoc', documentId, version }) as const

/** What `op: "ownDoc"` answers: the version's own doc, or why it could not be made (`code`: not-allowed, removed, no-version, no-words). */
export interface OwnDocResult {
  ok?: boolean
  error?: string
  code?: string
  documentId?: string
  versionN?: number
  artifactId?: string
}

/**
 * Give a version stored before every version was editable its own editable doc, before its first
 * edit or open for editing (PM ruling 2; ownVersionDoc.ts holds the page's state for it). Throws
 * the automation's own reason when it could not, so the screen can show it and stay read only.
 */
export function useOwnVersionDoc() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const ownVersionDoc = useCallback(
    async (input: { documentId: string; version: number }): Promise<string> => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DOCUMENT_ADD.context,
          id: LEGAL_DOCUMENT_ADD.id,
          inputs: {
            ...LEGAL_DOCUMENT_ADD.storedInputs,
            parameters: { __internals__: internals(), ...ownDocCall(input.documentId, input.version) },
          },
          options: {},
        },
      })
      const result = responseOf<OwnDocResult>(envelope)
      if (notOk(result) || !result.artifactId) throw new Error(result.error || 'Its editable copy could not be made.')
      return result.artifactId
    },
    [mutateAsync],
  )
  return { ownVersionDoc, isPending }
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
    // only Word .docx is added (LB-192); the screens refuse the rest first with docxRefusal's words
    allowedFileTypes: DOCX_FILE_TYPES,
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

/**
 * Import playbooks from Enterprise Builder artifacts.
 *
 * `skipped` is NOT a failure: an artifact the import could not read comes back with its
 * `reason`, beside everything that did land in `imported`. A screen that reports only
 * `imported.length` tells half the story.
 */
export function useImportPlaybooksFromEb() {
  const { call, isPending, error, reset } = useCallable<
    ImportFromEbResult,
    ImportPlaybooksFromEbInput
  >(
    IMPORT_PLAYBOOKS_FROM_EB,
    'These playbooks could not be imported.',
  )

  const importFromEb = useCallback(
    (input: { artifactIds: string[]; keyPrefix?: string }) =>
      call({
        // an array of strings on the automation side — never joined into one
        artifact_ids: input.artifactIds,
        // no owner is sent: the rows are created by the signed-in user's run, so the
        // platform makes them their ownerUserId
        key_prefix: input.keyPrefix,
      }),
    [call],
  )

  return { importFromEb, isPending, error, reset }
}

// ─── Legal Intake | Change Deal Team ─────────────────────────────────────────

export interface ChangeDealTeamResult {
  ok?: boolean
  errors?: string[]
  error?: string
  request?: Record<string, unknown>
}

/**
 * Add or remove a stakeholder on a request (LB-92). This is also the Follow control: following
 * is being on the deal team (LB-90, pm:answers.md:89), and the Following view reads this list.
 *
 * INCREMENTAL. This automation takes one person and an `op`, so there is no read-modify-write
 * and no way for a caller to wipe the rest of the team. A request keeps one list of the people
 * who follow it (LB-337): `Update Field` no longer takes `followers` (it answers
 * `field followers cannot be changed here`), and `dealTeam` is not in `LegalUpdateFieldName`
 * at all, so this is the only write path.
 *
 * `userId` is a PLATFORM user id, as the contract says ("The UnifyApps user to add or
 * remove") — never an `OBJ_lb_member` row id or a member key. That is the whole constraint on
 * the picker: a member row with no `platform_user_id` cannot be added, and 20 of the 24 rows
 * on this tenant have none.
 *
 * `side` is left out on an add unless given: the automation's own default is `business`,
 * which is right for a stakeholder named on a request.
 */
export function useChangeDealTeam() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const changeDealTeam = useCallback(
    async (input: {
      /** the legal_request row id */
      id: string
      /** the PLATFORM user id, never a member key */
      userId: string
      op: 'add' | 'remove'
      /** what they do on this deal, e.g. Account Executive — `add` only */
      title?: string
      /** `add` only; the automation defaults to `business` */
      side?: 'business' | 'legal'
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_CHANGE_DEAL_TEAM.context,
          id: LEGAL_CHANGE_DEAL_TEAM.id,
          inputs: {
            ...LEGAL_CHANGE_DEAL_TEAM.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({
                id: input.id,
                userId: input.userId,
                op: input.op,
                title: input.title,
                side: input.side,
              }),
            },
          },
          options: {},
        },
      })
      // The same refusal shape as its siblings: `ok: false` on an HTTP 200. `errors` is
      // read first and `error` kept as a fallback, since the contract was not read back
      // for this one and the other Legal automations use both spellings.
      const result = responseOf<ChangeDealTeamResult>(envelope)
      if (result.ok === false) {
        throw new Error(
          result.errors?.filter(Boolean).join('; ') ||
            result.error ||
            'The deal team could not be changed.',
        )
      }
      return result
    },
    [mutateAsync],
  )

  return { changeDealTeam, isPending, error, reset }
}

// ─── Legal Intake | Route Request ────────────────────────────────────────────

export interface RouteRequestResult {
  ok?: boolean
  errors?: string[]
  /** a rule the run could not read, or a rule set it could not read whole */
  warnings?: string[]
  matched?: boolean
  /** true when no rule fitted — a real outcome, NOT a failure */
  fell?: boolean
  /** true when more rules exist than one read takes */
  truncated?: boolean
  requestId?: string
  number?: string
  ruleKey?: string
  ruleName?: string
  assignee?: string
  assigneeName?: string
  handling?: string
  due?: number
  dueIn?: number
  dueSource?: string
  triaged?: boolean
  /** the sentence the activity thread records, in the automation's own words */
  say?: string
  activity?: Record<string, unknown>
}

/**
 * Run the routing rules over a request (LB-87).
 *
 * THE ROUTING DECISION IS THE SERVER'S. Since LB-113 the gated Create Request wrapper runs
 * this automation on every submission, so the form no longer evaluates `OBJ_lb_routing_rule`
 * in the browser. This hook is for a lawyer's deliberate re-route (`again: true`).
 *
 * `again` IS LOAD-BEARING. The decided rule `…r.refuses-a-second-run-on-a-triaged-request`
 * means a request already `triaged` is refused and NOTHING is written unless the caller asks
 * on purpose. So a re-route control must send `again: true` — without it every re-route of a
 * triaged request refuses, which is every request that has ever been routed.
 *
 * `fell: true` is NOT an error. No rule fitting is a real outcome: the request is left
 * unassigned for a lawyer, and the answer still carries a rule name
 * (`"No routing rule fits"`), which `feat.intake-triage.scope.no-rule-fits` requires so the
 * screen can say so.
 *
 * `warnings` carries what the run could not read — a rule whose threshold is not a number, a
 * condition on a field it does not understand, or a rule set longer than one read. None of
 * those is a failure, and all of them change how much the answer is worth. A caller that
 * drops them reports a partial reading of the rules as a complete one.
 */
export function useRouteRequest() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const routeRequest = useCallback(
    async (input: { id: string; again?: boolean }) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_ROUTE_REQUEST.context,
          id: LEGAL_ROUTE_REQUEST.id,
          inputs: {
            ...LEGAL_ROUTE_REQUEST.storedInputs,
            parameters: {
              __internals__: internals(),
              // `again` is a BOOLEAN on the automation side — never String(b). The stored
              // template is a string, but that is the template, not the field's type.
              ...only({ id: input.id, again: input.again }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<RouteRequestResult>(envelope)
      if (result.ok === false) {
        throw new Error(
          result.errors?.filter(Boolean).join('; ') || 'This request could not be routed.',
        )
      }
      return result
    },
    [mutateAsync],
  )

  return { routeRequest, isPending, error, reset }
}

// ─── Legal Intake | Delete Request ───────────────────────────────────────────

/**
 * THE HARD DELETE (legal-request.delete, dec.2026-10-28.delete-is-a-hard-delete).
 *
 * Deliberately NOT `updateField({ field: 'removed' })`. That flag hides a request and keeps
 * it; `q.obj-lb-request-delete-code-soft-deletes` answered that it "is not what Delete
 * means" and that the code was the gap. This closes it. Nothing in the app sets `removed`.
 *
 * THERE IS NO UNDO, so every caller must confirm first. The automation also refuses to
 * anyone who is not a legal admin (Legal team + Teams by Roles Admin), and refuses while a contract opened from the
 * request exists, naming that contract — so a refusal is normal traffic and its `errors`
 * are written to be read by a person, not logged.
 *
 * `ok: false` DOES NOT MEAN NOTHING HAPPENED. The delete is not transactional (the platform
 * offers no transaction), so a failure part way leaves rows already gone for good. The
 * automation keeps the request row in that case, so nothing is orphaned, and says in
 * `errors` what went. That is why the thrown message below is the automation's own text
 * rather than a generic one: it is the only place the half-done state is described.
 */
export function useDeleteRequest() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const deleteRequest = useCallback(
    async (input: { id: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DELETE_REQUEST.context,
          id: LEGAL_DELETE_REQUEST.id,
          inputs: {
            ...LEGAL_DELETE_REQUEST.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({ id: input.id }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<LegalDeleteRequestResult>(envelope)
      // `!result.ok`, NOT `result.ok === false`, and only on this call. `responseOf` answers
      // `{}` for an envelope with no `response` key, so `=== false` would read a reply it
      // could not parse at all as a SUCCESS — and this screen's success is a toast saying the
      // request is gone and a navigation away from it. An unreadable answer to a delete has
      // to fail. The other callables here keep `=== false` on purpose: Create Request refuses
      // with a non-empty `error` and does not always set `ok`, so `!result.ok` would turn its
      // successes into errors. The shapes differ, so the test differs.
      if (!result.ok) {
        throw new Error(
          result.errors?.filter(Boolean).join('; ') || 'This request could not be deleted.',
        )
      }
      return result
    },
    [mutateAsync],
  )

  return { deleteRequest, isPending, error, reset }
}

// ─── Legal Intake | Update Draft, from the card (LB-425) ─────────────────────

/**
 * Save one change the person made by hand on the request card beside their Submit with AI
 * chat (legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand).
 *
 * `byForm: true` keeps the value as set by the person (source `form`), posts nothing in the
 * chat and writes no history row; Show Request then rewrites `legal_request.view` and sends
 * `intake_changed_<artifactId>`, so the open card reads it again. The automation says no with
 * a non-empty `error` (not the starter, already submitted, no such draft) or by naming the
 * value in `rejected`, always on an HTTP 200, so the outcome is decided here and thrown in its
 * own words (`cardEditRefusal`).
 */
export function useUpdateDraftCard() {
  const { call, isPending } = useCallable<UpdateDraftResult>(
    LEGAL_INTAKE_UPDATE_DRAFT,
    'The change was not saved. Try again.',
  )
  const save = useCallback(
    async (input: { requestId: string; field: string; value: string | boolean | number; base?: Record<string, unknown> }) => {
      const result = await call({ requestId: input.requestId, byForm: true, fields: cardEditFields(input.field, input.value, input.base) })
      const refusal = cardEditRefusal(result)
      if (refusal) throw new Error(refusal)
      return result
    },
    [call],
  )
  return { save, isPending }
}

// ─── Legal Intake | Refresh Summary ──────────────────────────────────────────

/**
 * Rewrite the request's one-line gist, if it needs it (LB-174).
 *
 * CALLED UNCONDITIONALLY, ONCE A VISIT. The automation decides whether the gist is stale and
 * answers `reason: 'fresh'` without touching a model when it is not, so asking costs a
 * storage read. The alternative — deciding staleness in the app — means writing its rule a
 * second time ("newer than the last submit, status, assign, version, reply or note") and
 * watching the two drift. One definition, held where the work happens.
 *
 * NEVER THROWS ON A REFUSAL, unlike every other wrapper here. `busy`, `fresh`, `failed` and
 * `not_found` are all ordinary answers carrying the stored line, and the caller's job in each
 * case is the same: show what came back and stop waiting. A throw would turn "somebody else
 * is writing it" into an error on a page that is working perfectly.
 */
export function useRefreshSummary() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const refreshSummary = useCallback(
    async (input: { id: string }): Promise<LegalRefreshSummaryResult> => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_REFRESH_SUMMARY.context,
          id: LEGAL_REFRESH_SUMMARY.id,
          inputs: {
            ...LEGAL_REFRESH_SUMMARY.storedInputs,
            parameters: { __internals__: internals(), ...only({ id: input.id }) },
          },
          options: {},
        },
      })
      return responseOf<LegalRefreshSummaryResult>(envelope)
    },
    [mutateAsync],
  )

  return { refreshSummary, isPending, error, reset }
}

// ─── Legal Intake | Request Summary ──────────────────────────────────────────

// Re-read whenever the page re-reads the request, its thread or its documents after a change:
// a status, an assignee, a note, an upload, a new version.
readsFrom(LEGAL_INTAKE_REQUEST_SUMMARY.automationId, ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)

/**
 * The AI Summary box of one opened request, as `Legal Intake | Request Summary` writes it for
 * the signed-in caller. `summary` is undefined while the first answer is on its way and on a
 * refusal (`ok: false`): the box is left out in both. Only ever called from an opened request.
 */
export function useRequestSummary(id: string | undefined): {
  summary: LegalRequestSummary | undefined
  loading: boolean
  /** a read is on its way, a re-read of a cached answer included */
  fetching: boolean
  /** the read itself failed (not a refusal): its reason, for the working card's red step (LB-559) */
  failed: string | undefined
  /** the automation answered and refused (`ok: false`): the box is left out, with no card */
  refused: boolean
  refetch: () => Promise<unknown>
} {
  // ONE request object per id: a fresh one each render is a new query key each render
  const request = useMemo(
    () => ({
      id: LEGAL_INTAKE_REQUEST_SUMMARY.id,
      context: LEGAL_INTAKE_REQUEST_SUMMARY.context,
      inputs: { ...LEGAL_INTAKE_REQUEST_SUMMARY.storedInputs, parameters: { __internals__: internals(), id: id ?? '' } },
    }),
    [id],
  )
  const { data, isLoading, isFetching, error, refetch } = useExecuteWorkflowNode(request, { query: { enabled: !!id, retry: false } })
  const out = useMemo(() => (data ? responseOf<LegalRequestSummaryResult>(data) : undefined), [data])
  const summary = out?.ok && out.summary ? out.summary : undefined
  const failed = error ? failureMessage(error, 'The summary could not be written.') : undefined
  return { summary, loading: isLoading, fetching: isFetching, failed, refused: !!out && !summary, refetch }
}

// ─── Legal Document | Change ─────────────────────────────────────────────────

/**
 * Rename or delete one document (LB-134).
 *
 * THE DELETE IS PERMANENT (LB-329): it removes the document's comment threads, then the row with
 * every version, and the server refuses a restore. Callers ask first, as `useDeleteRequest`'s do,
 * and offer no Undo.
 *
 * Refuses with a SINGULAR `error` — `Update Field`'s `errors` list is a different shape, and
 * reading the wrong one here would print `undefined` as the reason.
 */
export function useChangeDocument() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const changeDocument = useCallback(
    async (input: LegalDocumentChangeInput) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DOCUMENT_CHANGE.context,
          id: LEGAL_DOCUMENT_CHANGE.id,
          inputs: {
            ...LEGAL_DOCUMENT_CHANGE.storedInputs,
            parameters: {
              __internals__: internals(),
              // `version` is an INTEGER on the automation side — never String(n). Sending it
              // at all switches a rename from the document's title to one version's name, so
              // `only` dropping an undefined is what keeps a title rename a title rename.
              ...only({
                documentId: input.documentId,
                op: input.op,
                title: input.title,
                name: input.name,
                version: input.version,
              }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<LegalDocumentChangeResult>(envelope)
      // `!result.ok`, not `result.ok === false`: `responseOf` answers `{}` for an envelope it
      // cannot read, and treating that as a success would report a delete that never happened.
      if (!result.ok) {
        throw new Error(result.error || 'This document could not be changed.')
      }
      return result
    },
    [mutateAsync],
  )

  return { changeDocument, isPending, error, reset }
}

// ─── Legal Document | Compare ────────────────────────────────────────────────

/**
 * A redline between two versions, kept as a new document or as the next version (LB-194).
 *
 * ONLY CALLED BEHIND `COMPARE_IN_VERSION_MENU`, which is off: the automation compares
 * editable-doc text read through `/api/doc`, and orbit UAT does not serve it (LB-76), so
 * every run refuses there today. See `LegalDocumentCompareInput`.
 *
 * Refuses with a SINGULAR `error`, read the way `useChangeDocument` reads it.
 */
export function useCompareDocuments() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const compareDocuments = useCallback(
    async (input: LegalDocumentCompareInput) => {
      // no data source yet (compareBinding.ts): say so rather than send a call that is refused
      if (!COMPARE_BINDING) throw new Error('Compare is not connected yet.')
      const envelope = await mutateAsync({
        data: {
          context: COMPARE_BINDING.context,
          id: COMPARE_BINDING.id,
          inputs: {
            ...COMPARE_BINDING.storedInputs,
            parameters: {
              __internals__: internals(),
              // the versions are INTEGERS on the automation side — never String(n)
              ...only({
                fromDocumentId: input.fromDocumentId,
                toDocumentId: input.toDocumentId,
                fromVersion: input.fromVersion,
                toVersion: input.toVersion,
                name: input.name,
                saveAs: input.saveAs,
              }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<LegalDocumentCompareResult>(envelope)
      // `!result.ok`: an unreadable envelope answers `{}`, and that is not a comparison made
      if (!result.ok) {
        throw new Error(result.error || 'These versions could not be compared.')
      }
      return result
    },
    [mutateAsync],
  )

  return { compareDocuments, isPending, error, reset }
}

// ─── Legal Intake | Change Comment ───────────────────────────────────────────

/**
 * Every write a comment thread takes (LB-162): start one, reply, resolve, reopen, set a
 * status, edit or delete your own words, edit or delete your own reply.
 *
 * ONE WRAPPER FOR NINE OPS, because it is one automation with one refusal shape — the same
 * reason `useChangeDocument` covers rename, delete and restore. `LegalChangeCommentInput`'s
 * `op` is what decides which fields matter, and `only` drops the rest, so a resolve sends no
 * `text` and a reply sends no `version`.
 *
 * THE INPUT TYPE IS THE AUTOMATION'S OWN (`LegalChangeCommentInput`), spread rather than
 * re-listed. Two things that buys, both of which have bitten this file before:
 *
 *   * `version` is an INTEGER and `mentions` / `assignTo` are an array and an object. A
 *     `String(n)` or a joined list typechecks nowhere now instead of 500ing at run time.
 *   * `blockId` is typed `never` there, so a future caller CANNOT send one — the anchoring
 *     decision is enforced by the compiler rather than by a comment. See that field's note.
 *
 * REFUSES WITH A SINGULAR `error` ON AN HTTP 200, like `Document | Change`. The refusals are
 * written for a person to read ("only its author can edit a comment", "no such reply"), so
 * callers show `failureMessage(failure, …)` and get the automation's own sentence.
 *
 * `!result.ok` rather than `result.ok === false`, for the reason `useDeleteRequest` spells
 * out: `responseOf` answers `{}` for an envelope it could not parse, and reading that as a
 * success would report a resolve, a delete or a new thread that never happened.
 *
 * WHAT THIS CANNOT DO, and what that means for a screen (both read off the automation's
 * body, both recorded on `LegalChangeCommentInput`):
 *
 *   * An existing thread is assigned ONLY by `op: 'reply'` with words — `resolve`, `reopen`,
 *     `status` and the edit ops ignore `assignTo` entirely. So "hand this to someone" belongs
 *     in the reply composer, not on a menu of its own.
 *   * An assignment CANNOT BE CLEARED by any op. An empty `assignTo` is a no-op, so an
 *     "Unassign" control would do nothing and report success. Do not draw one.
 */
export function useChangeComment() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const changeComment = useCallback(
    async (input: LegalChangeCommentInput) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_CHANGE_COMMENT.context,
          id: LEGAL_CHANGE_COMMENT.id,
          inputs: {
            ...LEGAL_CHANGE_COMMENT.storedInputs,
            parameters: {
              __internals__: internals(),
              // `only` drops the keys left undefined, so a stored `{{ }}` template is never
              // replaced by an empty value. That matters most for `version`: sent as an empty
              // string it would not cast, and left out it means "the document's current
              // version", which is right for a comment on the version being read.
              ...only({
                op: input.op,
                commentId: input.commentId,
                documentId: input.documentId,
                version: input.version,
                quote: input.quote,
                clause: input.clause,
                text: input.text,
                mentions: input.mentions,
                assignTo: input.assignTo,
                replyId: input.replyId,
                status: input.status,
              }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<LegalChangeCommentResult>(envelope)
      if (!result.ok) {
        throw new Error(result.error || 'This comment could not be saved.')
      }
      return result
    },
    [mutateAsync],
  )

  return { changeComment, isPending, error, reset }
}

// ─── Legal Document | Word Comments (Download) and | SharePoint (Open in Word) ─

/** Word Comments `op: "write"`: the Word file for the person clicking, with the threads they may read. */
export interface WordFileResult {
  ok?: boolean
  error?: string
  /** `/api/file/asset/download/<id>`, for this person only — a new one every click, never cached */
  url?: string
  /** how many threads are in it */
  threads?: number
  /** nothing was made: a version with no file and no text, or a signed copy with no stored source */
  skipped?: string
  /** the file behind `url`: for a signed copy (LB-862) the stored PDF itself, so the saved file is
   *  named by its own type (`application/pdf`), never as a .docx */
  file?: { name?: string; mimeType?: string; fileFormat?: string; size?: number; source?: string; sourceType?: string }
}

/**
 * Download (legal-document.download): the version as a Word file carrying the comments the
 * person clicking may read — every thread for legal, only theirs for anyone else
 * (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned), on a document everyone on
 * the request may read (legal-document.r.everyone-on-the-request-sees-every-document). Made at the moment of the click, so the link is never kept.
 *
 * The answer is returned whole, `ok: false` included, because the caller has a fallback to
 * choose (`skipped` opens the stored file) and the error to show.
 */
export function useWordFile() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const writeWordFile = useCallback(
    async (input: { documentId: string; version?: number }): Promise<WordFileResult> => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_WORD_COMMENTS.context,
          id: LEGAL_WORD_COMMENTS.id,
          inputs: {
            ...LEGAL_WORD_COMMENTS.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({ op: 'write', documentId: input.documentId, version: input.version }),
            },
          },
          options: {},
        },
      })
      return responseOf<WordFileResult>(envelope)
    },
    [mutateAsync],
  )
  return { writeWordFile, isPending }
}

/** SharePoint `op: "open"`: the document's one SharePoint file, in Word for the web. */
export interface OpenInWordResult {
  ok?: boolean
  error?: string
  /** why it refused: `no-sharepoint` (fall back to Download) or `not-legal` */
  code?: string
  /** Word for the web; a view link while out for signature or signed */
  url?: string
  /** `uploaded` on the first open, `rebuilt` when the file was made again from the page, `opened` otherwise (LB-514) */
  action?: string
  /** the file does not have every word on the page yet: someone is in Word, or it could not be made again (LB-514) */
  behind?: boolean
}

/** LB-561: the parameters of SharePoint's catch-up for one document (`op: "reconnect"`), as Check again sends them. */
export const reconnectWordCall = (documentId: string) => ({ op: 'reconnect', documentId }) as const

/** The refusal that means "no SharePoint in this workspace": fall back to Download. */
export const SHAREPOINT_NOT_SET_UP = 'no-sharepoint'

/**
 * Open in Word (legal-document.open-in-editor): the document's one SharePoint file, made from the
 * current version with every thread on the first open and the same file for everyone in legal
 * after. Legal only — the automation refuses anyone else ("Only legal can open a document in Word.").
 *
 * The answer is returned whole, `ok: false` included: the caller falls back to Download when
 * SharePoint is not set up, and shows any other error as it comes.
 */
export function useOpenInWord() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const call = useCallback(
    async (parameters: Record<string, unknown>): Promise<OpenInWordResult> => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_SHAREPOINT.context,
          id: LEGAL_SHAREPOINT.id,
          inputs: {
            ...LEGAL_SHAREPOINT.storedInputs,
            parameters: { __internals__: internals(), ...parameters },
          },
          options: {},
        },
      })
      return responseOf<OpenInWordResult>(envelope)
    },
    [mutateAsync],
  )
  /**
   * LB-561: `version` (the version on show's stored number) opens that version's own working file
   * (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file); left out, the
   * automation opens the current version's, as before. The input's name is this app's choice.
   */
  const openInWord = useCallback(
    (input: { documentId: string; version?: number }) =>
      call({ op: 'open', documentId: input.documentId, ...only({ version: input.version }) }),
    [call],
  )
  /**
   * LB-561: SharePoint `op: "reconnect"` for one document, pressed as Check again once a legal admin
   * renewed the workspace's SharePoint connection: each paused version's session catches up what
   * changed on either side while it was paused, then is live again; a version whose file still
   * cannot be read stays paused, and the answer says why (legal-document.reconnect-editor).
   */
  const reconnectWord = useCallback((input: { documentId: string }) => call(reconnectWordCall(input.documentId)), [call])
  return { openInWord, reconnectWord, isPending }
}

// ─── Legal Email: What Changed, Create, Reply To Version ─────────────────────

/** A ticked row of Email with Outlook's attach list: a document, at its stored version number. */
export interface EmailAttachment {
  docId: string
  /** the version's stored `n` (DocumentVersionRow.number), not its place in the list */
  version: number
}

/** Someone the email goes to, as Create takes them. */
export interface EmailRecipient {
  name: string
  email: string
  userId?: string
  kind: 'deal-team' | 'external'
}

export interface EmailCreateResult {
  ok?: boolean
  error?: string
  /** why it was refused: outlook-not-connected, outlook-wrong-account, outlook-reconnect, outlook-consent, … */
  code?: string
  emailId?: string
  /** opens the draft in Outlook on the web */
  webLink?: string
  /** "Opened in Outlook as a draft to Marcus Hale and 1 other" */
  toast?: string
}

/**
 * Open in Outlook (legal-email.create): a draft in Outlook with clean copies of the approved
 * versions attached, and its link. Clavia never sends (legal-email.r.never-sends-only-drafts).
 * The server checks everything again — who may, approval, one at a time — so the answer is
 * returned whole, `ok: false` included, for the dialog to show.
 */
export function useEmailCreate() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const emailCreate = useCallback(
    async (input: {
      requestId: string
      documentId: string
      to: EmailRecipient[]
      subject: string
      message: string
      attachments: EmailAttachment[]
    }): Promise<EmailCreateResult> => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_EMAIL_CREATE.context,
          id: LEGAL_EMAIL_CREATE.id,
          inputs: {
            ...LEGAL_EMAIL_CREATE.storedInputs,
            parameters: { __internals__: internals(), ...input },
          },
          options: {},
        },
      })
      return responseOf<EmailCreateResult>(envelope)
    },
    [mutateAsync],
  )
  return { emailCreate, isPending }
}

export interface ReplyToVersionResult {
  ok?: boolean
  error?: string
  documentId?: string
  versionN?: number
}

/**
 * "Add as new version" under a reply (legal-email.log-reply.r.a-docx-reply-offers-a-new-version):
 * the reply's Word file becomes the next version of the document. `documentId` only when the
 * email attached several documents. Legal only; the answer is returned whole.
 */
export function useEmailReplyToVersion() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const replyToVersion = useCallback(
    async (input: { emailId: string; messageId: string; documentId?: string }): Promise<ReplyToVersionResult> => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_EMAIL_REPLY_TO_VERSION.context,
          id: LEGAL_EMAIL_REPLY_TO_VERSION.id,
          inputs: {
            ...LEGAL_EMAIL_REPLY_TO_VERSION.storedInputs,
            parameters: { __internals__: internals(), ...only(input) },
          },
          options: {},
        },
      })
      return responseOf<ReplyToVersionResult>(envelope)
    },
    [mutateAsync],
  )
  return { replyToVersion, isPending }
}

// ─── Legal Intake | Lift Out Joined Ask (LB-945) ─────────────────────────────

export interface LiftOutJoinedAskResult {
  ok?: boolean
  error?: string
  /** the new request's number; on a refusal, the one it became when it was lifted out before */
  number?: string
  /** `lifting` while another lift of this line runs, `lifted` once done */
  status?: string
}

/**
 * The app data source that calls Legal Intake | Lift Out Joined Ask (6b0177b24116f0432c094bd6),
 * made by Code Builder on QA's app (e_6b07f6e812e2ef3120200ce9, LB-1034). The automation is on QA
 * only, so this binding is QA's, unlike the UAT ones above it. On UAT no line is ever joined from a
 * channel, so the page never offers Lift out there.
 */
export const LIFT_OUT_JOINED_ASK: CallableBinding | null = LEGAL_LIFT_OUT_JOINED_ASK

/** Whether the app can lift an ask out: its data source is bound. */
export const liftOutReady = LIFT_OUT_JOINED_ASK !== null

/**
 * Lift a second ask Clavia joined to a request out into a request of its own
 * (legal-request.lift-out-joined-ask). The automation makes the new request through the one
 * create run, writes the split line on both requests and tells the asker in their thread. It
 * refuses anybody but the request's assignee or a legal admin, a line that was not joined, and
 * one lifted out already, always on an HTTP 200 with `ok: false` and a reason for a person, so
 * the answer is returned whole and read by `liftOutOutcome`.
 */
export function useLiftOutJoinedAsk() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const liftOut = useCallback(
    async (input: { requestId: string; lineId: string }): Promise<LiftOutJoinedAskResult> => {
      const binding = LIFT_OUT_JOINED_ASK
      if (!binding) throw new Error('Lift out is not available yet.')
      const envelope = await mutateAsync({
        data: {
          context: binding.context,
          id: binding.id,
          inputs: {
            ...(binding.storedInputs as Record<string, unknown>),
            parameters: { __internals__: internals(), ...only(input) },
          },
          options: {},
        },
      })
      return responseOf<LiftOutJoinedAskResult>(envelope)
    },
    [mutateAsync],
  )
  return { liftOut, isPending }
}

// ─── Legal Document | Doc API, Legal Document | Save Version (LB-76) ─────────

/**
 * One call to the editable-docs service through `Legal Document | Doc API`, answering the
 * service's own body. Throws when the call did not reach the service (`ok` not true) — a
 * refused EDIT still answers here, inside the body, and is read by `liveDoc.ts`.
 *
 * Only paths under `/api/doc/` are sent: the automation calls whatever path it is given, as the
 * person, so the app never hands it one it did not build.
 */
export function useDocApi() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()

  const callDoc = useCallback(
    async (input: LegalDocumentDocApiInput): Promise<Record<string, unknown>> => {
      // the doc, its outline, its ops, one saved snapshot of it (LB-459: `snapshot?entityVersion=<n>`),
      // what changed since a revision and those blocks read (LB-507: `?sinceRev=<n>`, `/read`), and
      // a version's words at its named revision when its Word preview fails (LB-580: `?atRev=<n>`)
      if (!/^\/api\/doc\/[A-Za-z0-9_-]+(\/(outline|ops|read)|\/snapshot\?entityVersion=\d{1,12}|\?(sinceRev|atRev)=\d{1,12})?$/.test(input.path)) {
        throw new Error('That is not a document address the app reads or writes.')
      }
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DOCUMENT_DOC_API.context,
          id: LEGAL_DOCUMENT_DOC_API.id,
          inputs: {
            ...LEGAL_DOCUMENT_DOC_API.storedInputs,
            parameters: { __internals__: internals(), ...only({ method: input.method, path: input.path, body: input.body }) },
          },
          options: {},
        },
      })
      const result = responseOf<LegalDocumentDocApiResult>(envelope)
      if (result.ok !== true) {
        throw new Error(result.error || (result.status ? `The document service answered ${result.status}.` : 'The document service did not answer.'))
      }
      return result.body ?? {}
    },
    [mutateAsync],
  )

  return { callDoc, isPending }
}

/**
 * Calls one of the live-sync automations (`Legal Document | Word Clash`, `Legal Document |
 * Presence`) through its data source, or throws when it has none yet (`./liveSync`). Both answer
 * `ok` and, on a refusal, an `error` written for a person.
 */
function useLiveSyncCall<T extends { ok?: boolean; error?: string }>(binding: CallableBinding | null, fallback: string) {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  return useCallback(
    async (parameters: Record<string, unknown>): Promise<T> => {
      if (!binding) throw new Error(NOT_CONNECTED)
      const envelope = await mutateAsync({
        data: {
          context: binding.context,
          id: binding.id,
          inputs: { ...(binding.storedInputs as Record<string, unknown>), parameters: { __internals__: internals(), ...only(parameters) } },
          options: {},
        },
      })
      const result = responseOf<T>(envelope)
      if (notOk(result)) throw new Error(result.error || fallback)
      return result
    },
    [binding, fallback, mutateAsync],
  )
}

/** Why a live-sync call could not be made: its automation has no data source in this app yet. */
export const NOT_CONNECTED = 'This is not connected in this app yet.'

/**
 * Settles a paragraph Word and the page both changed (LB-507,
 * legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it): `keep: 'word'`
 * puts Word's words on it, `'page'` leaves the page's. Legal only, on the server.
 */
export function useWordClash() {
  const call = useLiveSyncCall<WordClashResult>(WORD_CLASH_BINDING, 'The paragraph could not be settled.')
  const settle = useCallback(
    (documentId: string, blockId: string, keep: 'word' | 'page') => call({ documentId, blockId, keep }),
    [call],
  )
  return { settle, connected: !!WORD_CLASH_BINDING }
}

/**
 * Says which paragraph this tab's cursor is in, and answers who else is in the document
 * (LB-507, legal-document.edit-in-place.r.names-on-paragraphs). Legal only, on the server.
 */
export function usePresence() {
  const call = useLiveSyncCall<PresenceResult>(PRESENCE_BINDING, 'Who else is here could not be read.')
  return { tell: call, connected: !!PRESENCE_BINDING }
}

/**
 * Starts an approval again after the version it waits on was edited (LB-460,
 * legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval): the waiting
 * ask is withdrawn (`Legal Document | Approval` op `withdraw`, which tells the approvers), then the
 * same people are asked again on the same version (op `ask`, the same plan). No new version.
 */
export function useRestartApproval() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()

  const call = useCallback(
    async (input: LegalDocumentApprovalInput) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DOCUMENT_APPROVAL.context,
          id: LEGAL_DOCUMENT_APPROVAL.id,
          inputs: {
            ...LEGAL_DOCUMENT_APPROVAL.storedInputs,
            parameters: {
              __internals__: internals(),
              ...only({ documentId: input.documentId, op: input.op, version: input.version, plan: input.plan, by: input.by }),
            },
          },
          options: {},
        },
      })
      const result = responseOf<LegalDocumentApprovalResult>(envelope)
      if (notOk(result)) throw new Error(result.error || 'The approval could not be changed.')
      return result
    },
    [mutateAsync],
  )

  /**
   * `version` is the version's stored place in the document's list (1-based); `label` is how the
   * page names it ("v3"), for the message when only the withdraw went through.
   */
  const restartApproval = useCallback(
    async (documentId: string, version: number, pending: PendingAsk, label: string) => {
      const [withdraw, ask] = restartCalls(documentId, version, pending)
      await call(withdraw)
      try {
        await call(ask)
      } catch (failure) {
        // the old ask is already withdrawn: say so, so nobody thinks it is still waiting
        throw new Error(restartHalfDone(label, (failure as Error).message))
      }
    },
    [call],
  )

  /**
   * The person was asked whether to restart the approval of this version, and picked (LB-561,
   * legal-document.edit-in-place.r.restart-approval-after-a-closed-tab): their stored "ask at next
   * open" mark (`askRestart`, written by the server on their save) is dropped (op `asked`). The
   * server names the person from the caller. Nothing goes to the approvers.
   */
  const askedRestart = useCallback(
    async (documentId: string, version: number) => {
      await call({ documentId, op: 'asked', version })
    },
    [call],
  )

  return { restartApproval, askedRestart, isPending }
}

/**
 * Records who last edited a document's wording, and its Activity line, after a save that wrote
 * words (LB-76, pm:answers.md: a line on the Activity tab and the last editor on every save).
 */
export function useRecordEdit() {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()

  const recordEdit = useCallback(
    async (input: LegalDocumentRecordEditInput) => {
      const envelope = await mutateAsync({
        data: {
          context: LEGAL_DOCUMENT_RECORD_EDIT.context,
          id: LEGAL_DOCUMENT_RECORD_EDIT.id,
          inputs: {
            ...LEGAL_DOCUMENT_RECORD_EDIT.storedInputs,
            parameters: { __internals__: internals(), ...only({ documentId: input.documentId, revision: input.revision, version: input.version }) },
          },
          options: {},
        },
      })
      const result = responseOf<LegalDocumentRecordEditResult>(envelope)
      if (notOk(result)) throw new Error(result.error || 'The edit could not be recorded.')
      return result
    },
    [mutateAsync],
  )

  return { recordEdit }
}
