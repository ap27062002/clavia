// The six intake and import automations the app calls, one wrapper each.
//
// They follow the same rules as ./playbookActions.ts and ./reviewActions.ts, measured
// against a live dataSource:
//
//   1. `context` and `storedInputs` go on the wire WHOLE. An `inputs` short of
//      version / runtimeConnections / synchronous is refused with
//      `forbidden datasource : invalid input`, an error that names no field.
//   2. `parameters` REPLACES the stored `{{ }}` templates. A spread that leaves them
//      is not refused — the automation runs on the literal string `"{{request_key}}"`
//      and fails somewhere downstream, far from here.
//
// Each of these six returns `{success, message, ...}` and says no by setting
// `success: false` with a 200 — never by failing the call. So the outcome is decided
// here, once, and thrown; a component's `catch` reads it with `failureMessage` from
// './playbookActions' (re-exported by '@/data'), which also keeps a failed CALL's raw
// `[UAFetchError] … : [id]` line out of the toast.
//
// Each value goes in its DECLARED type. `due` is an integer (epoch milliseconds),
// `urgent` a boolean, `links` an array of strings, `documents` an array of objects.
// `String(n)` on a number field reaches it as text and the run fails to cast it — a 500
// that still typechecks and builds green.
//
// THREE BEHAVIOURS A CALLER MUST RESPECT, because none of them is a failure:
//
//   * AUTHORITY. Every intake automation resolves the acting member from the SIGNED-IN
//     user and refuses when they may not act (a requester may only touch requests they
//     submitted; admins and lawyers may touch any). The refusal arrives as
//     `success: false`, so this file throws and the component shows `failureMessage(...)`.
//     The `by_member_key` / `who_member_key` inputs are ADMIN-ONLY OVERRIDES: leave them
//     out and the automation uses the signed-in member, which is what the app wants.
//     Every result carries `actor_member_key` — the member the action was really
//     recorded as, which is NOT necessarily what the caller passed.
//   * `missing_details` holds workspace LABELS, verbatim, curly apostrophe included
//     (`["Counterparty", "What it’s for", "When it’s needed"]`). Render them as given;
//     never map, re-case or re-punctuate them.
//   * `due_source` is `requester` | `rule` | `default` — where the due date came from.
//     Older requests carry NONE, which means unknown, not `default`.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

import {
  CHANGE_REQUEST_STATUS,
  CHECK_REQUEST_DETAILS,
  CREATE_REQUEST,
  IMPORT_PLAYBOOKS_FROM_EB,
  POST_REQUEST_ACTIVITY,
  ROUTE_REQUEST,
} from './callables'

// This app's own global page — the page the dataSources are anchored to. Derived, never
// hardcoded: a literal slug names whichever app it was copied from.
// The page every one of this app's callable dataSources is anchored to. Read off
// the dataSource itself (`interfacePageId: e_global_app-7d0745e1e831`), NOT from
// the automation-integration skill, whose example spells it `global-page-of-<id>`
// — that form is wrong for this app, and the platform's own answer is the one
// that has to match. Derived from the app id rather than pasted: a literal slug
// names whichever app it was copied from.
const PAGE_SLUG = `e_global_${import.meta.env.VITE_APPLICATION_ID}`

const internals = () =>
  ({ m: 'BUILDER', s: PAGE_SLUG, c: 'PLATFORM', p: 'browser' }) as const

/** What every one of the six returns. The rest of each shape is declared per wrapper. */
type AutomationOutcome = {
  success?: boolean
  message?: string
  /**
   * The member the action was recorded as — resolved from the SIGNED-IN user, not from
   * any key the caller sent. Show this when the screen names who did something.
   */
  actor_member_key?: string
}

/** Where a request's due date came from. Absent on requests made before it was recorded. */
export type DueSource = 'requester' | 'rule' | 'default'

/** A document sent in with a new request. `content` is its text; `file_name` its name. */
export type NewRequestDocument = {
  title: string
  side?: 'ours' | 'theirs'
  file_name?: string
  content?: string
  tag?: string
}

export type CreateRequestResult = AutomationOutcome & {
  request_key?: string
  pipeline?: string
  stage?: string
  /** epoch milliseconds */
  due?: number
  due_source?: DueSource
  /** workspace LABELS, verbatim — render as given */
  missing_details?: string[]
  rule_key?: string
  assignee?: string
  handling?: string
  needs_contract?: boolean
}

export type RouteRequestResult = AutomationOutcome & {
  rule_key?: string
  rule_name?: string
  assignee?: string
  handling?: string
  /** epoch milliseconds */
  due?: number
  due_source?: DueSource
  needs_contract?: boolean
  /** false when no rule fitted, which is not a failure */
  matched?: boolean
}

export type ChangeStatusResult = AutomationOutcome & {
  status?: string
  stage?: string
  stage_index?: number
  waiting_on?: string
  /** epoch milliseconds */
  completed_at?: number
}

export type PostActivityResult = AutomationOutcome & {
  activity_key?: string
  seq?: number
  kind?: string
  /** true when the requester can see it — a `reply`. `note` and `comment` are internal. */
  portal?: boolean
}

export type CheckDetailsResult = AutomationOutcome & {
  /** workspace LABELS, verbatim — render as given */
  missing_details?: string[]
  checked?: string[]
  not_checked?: string[]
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

/**
 * The one place an automation's outcome is decided.
 *
 * Tests for the FAILING value, not for truthiness: `if (!result.success)` would also
 * throw for an output that carries no `success` field, failing every good call. All six
 * of these declare one, so the test is exact. Carries the automation's own `message`,
 * which is what an authority refusal explains ("You can only act on requests you
 * submitted") — a generic sentence throws that away.
 */
function unwrap<T extends AutomationOutcome>(envelope: unknown, fallback: string): T {
  const result = ((envelope as { response?: T } | null)?.response ?? {}) as T
  if (result.success === false) {
    throw new Error(result.message || fallback)
  }
  return result
}

/**
 * Submit a new request.
 *
 * `submitterMemberKey` defaults to the signed-in member — leave it out unless an admin
 * is filing on someone's behalf. The result says where it was routed (`rule_key`,
 * `assignee`, `handling`), when it is due and WHY (`due`, `due_source`), and what the
 * workspace still needs as `missing_details` LABELS to render verbatim.
 */
export function useCreateRequest() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const createRequest = useCallback(
    async (input: {
      title: string
      type: string
      detail?: string
      submitterMemberKey?: string
      source?: string
      sourceWhere?: string
      paper?: 'ours' | 'theirs'
      counterpartyKey?: string
      dealKey?: string
      team?: string
      urgent?: boolean
      purpose?: string
      /** epoch milliseconds — an integer, never String(n) */
      due?: number
      documents?: NewRequestDocument[]
      threadRef?: Record<string, unknown>
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: CREATE_REQUEST.context,
          id: CREATE_REQUEST.id,
          inputs: {
            ...CREATE_REQUEST.storedInputs,
            parameters: {
              __internals__: internals(),
              title: input.title,
              type: input.type,
              detail: input.detail,
              submitter_member_key: input.submitterMemberKey,
              source: input.source,
              source_where: input.sourceWhere,
              paper: input.paper,
              counterparty_key: input.counterpartyKey,
              deal_key: input.dealKey,
              team: input.team,
              // boolean on the automation side — never String(b)
              urgent: input.urgent,
              purpose: input.purpose,
              // integer (epoch ms) on the automation side — never String(n)
              due: input.due,
              // an array of objects on the automation side — never JSON.stringify'd
              documents: input.documents,
              thread_ref: input.threadRef,
            },
          },
          options: {},
        },
      })
      return unwrap<CreateRequestResult>(envelope, 'This request could not be submitted.')
    },
    [mutateAsync],
  )

  return { createRequest, isPending, error, reset }
}

/**
 * Run the routing rules over a request again.
 *
 * `matched: false` is NOT a failure — it means no rule fitted, and the screen should say
 * so rather than claim a re-route. When one did, `rule_name` names it and `due_source`
 * comes back as `rule`.
 */
export function useRouteRequest() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const routeRequest = useCallback(
    async (input: { requestKey: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: ROUTE_REQUEST.context,
          id: ROUTE_REQUEST.id,
          inputs: {
            ...ROUTE_REQUEST.storedInputs,
            parameters: {
              __internals__: internals(),
              request_key: input.requestKey,
            },
          },
          options: {},
        },
      })
      return unwrap<RouteRequestResult>(envelope, 'This request could not be re-routed.')
    },
    [mutateAsync],
  )

  return { routeRequest, isPending, error, reset }
}

/**
 * Move a request: its status, its stage, or who it waits on.
 *
 * At least one of `status`, `stage` and `waitingOn` must be given — the automation
 * refuses a call that changes nothing. `byMemberKey` is an admin-only override; leave it
 * out and the change is recorded as the signed-in member, which comes back as
 * `actor_member_key`.
 */
export function useChangeRequestStatus() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const changeStatus = useCallback(
    async (input: {
      requestKey: string
      status?: 'new' | 'progress' | 'waiting' | 'done'
      stage?: string
      waitingOn?: 'requester' | 'legal'
      note?: string
      byMemberKey?: string
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: CHANGE_REQUEST_STATUS.context,
          id: CHANGE_REQUEST_STATUS.id,
          inputs: {
            ...CHANGE_REQUEST_STATUS.storedInputs,
            parameters: {
              __internals__: internals(),
              request_key: input.requestKey,
              status: input.status,
              stage: input.stage,
              waiting_on: input.waitingOn,
              note: input.note,
              by_member_key: input.byMemberKey,
            },
          },
          options: {},
        },
      })
      return unwrap<ChangeStatusResult>(envelope, 'This request could not be moved.')
    },
    [mutateAsync],
  )

  return { changeStatus, isPending, error, reset }
}

/**
 * Say something on a request: a `reply` the requester sees, or a `comment`/`note` that
 * stays inside legal.
 *
 * Only those three kinds may be posted — the other activity kinds (`event`, `version`,
 * `status`, `assign`, `email`, `clavia`) are written by the automations themselves. The
 * result's `portal` says whether what was posted is visible to the requester, so the UI
 * can confirm what really happened rather than what the composer intended.
 */
export function usePostRequestActivity() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const postActivity = useCallback(
    async (input: {
      requestKey: string
      kind: 'reply' | 'comment' | 'note'
      body: string
      whoMemberKey?: string
      messageSubject?: string
      via?: string
      toName?: string
      /** an array of strings on the automation side — never joined into one */
      links?: string[]
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: POST_REQUEST_ACTIVITY.context,
          id: POST_REQUEST_ACTIVITY.id,
          inputs: {
            ...POST_REQUEST_ACTIVITY.storedInputs,
            parameters: {
              __internals__: internals(),
              request_key: input.requestKey,
              kind: input.kind,
              body: input.body,
              who_member_key: input.whoMemberKey,
              message_subject: input.messageSubject,
              via: input.via,
              to_name: input.toName,
              links: input.links,
            },
          },
          options: {},
        },
      })
      return unwrap<PostActivityResult>(envelope, 'This could not be posted.')
    },
    [mutateAsync],
  )

  return { postActivity, isPending, error, reset }
}

/**
 * Check a request against what the workspace asks for its type.
 *
 * `missing_details` comes back as the workspace's own LABELS, verbatim — render them as
 * given. An empty array means nothing is missing, which is a result worth showing, not an
 * empty state.
 */
export function useCheckRequestDetails() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const checkDetails = useCallback(
    async (input: { requestKey: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: CHECK_REQUEST_DETAILS.context,
          id: CHECK_REQUEST_DETAILS.id,
          inputs: {
            ...CHECK_REQUEST_DETAILS.storedInputs,
            parameters: {
              __internals__: internals(),
              request_key: input.requestKey,
            },
          },
          options: {},
        },
      })
      return unwrap<CheckDetailsResult>(
        envelope,
        'This request’s details could not be checked.',
      )
    },
    [mutateAsync],
  )

  return { checkDetails, isPending, error, reset }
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
