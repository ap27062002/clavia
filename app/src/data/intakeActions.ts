// The six intake and import automations the app calls, one wrapper each.
//
// Each wrapper names its own typed input, maps it to the automation's snake_case
// parameters, and hands them to `useCallable` from ./callable — which owns the envelope,
// the `__internals__` block and the outcome decision. Each of these six returns
// `{success, message, ...}` and says no by setting `success: false` with a 200, never by
// failing the call, so the refusal is thrown there; a component's `catch` reads it with
// `failureMessage` from './callable' (re-exported by '@/data'), which also keeps a failed
// CALL's raw `[UAFetchError] … : [id]` line out of the toast. The rules behind all of
// that are written down in ./callable.
//
// What stays here: the mapping, and the types each value goes in. `due` is an integer
// (epoch milliseconds), `urgent` a boolean, `links` an array of strings, `documents` an
// array of objects. `String(n)` on a number field reaches it as text and the run fails to
// cast it — a 500 that still typechecks and builds green.
//
// THREE BEHAVIOURS A CALLER MUST RESPECT, because none of them is a failure:
//
//   * AUTHORITY. Every intake automation resolves the acting member from the SIGNED-IN
//     user and refuses when they may not act (a requester may only touch requests they
//     submitted; admins and lawyers may touch any). The refusal arrives as
//     `success: false`, so the call throws and the component shows `failureMessage(...)`.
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

import { type AutomationOutcome, useCallable } from './callable'
import {
  CHANGE_REQUEST_STATUS,
  CHECK_REQUEST_DETAILS,
  CREATE_REQUEST,
  IMPORT_PLAYBOOKS_FROM_EB,
  POST_REQUEST_ACTIVITY,
  ROUTE_REQUEST,
} from './callables'

/**
 * What every one of the six returns: the shared outcome, plus the one field all of
 * intake's automations add. The rest of each shape is declared per wrapper.
 */
type IntakeOutcome = AutomationOutcome & {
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

export type CreateRequestResult = IntakeOutcome & {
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

export type RouteRequestResult = IntakeOutcome & {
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

export type ChangeStatusResult = IntakeOutcome & {
  status?: string
  stage?: string
  stage_index?: number
  waiting_on?: string
  /** epoch milliseconds */
  completed_at?: number
}

export type PostActivityResult = IntakeOutcome & {
  activity_key?: string
  seq?: number
  kind?: string
  /** true when the requester can see it — a `reply`. `note` and `comment` are internal. */
  portal?: boolean
}

export type CheckDetailsResult = IntakeOutcome & {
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

export type ImportFromEbResult = IntakeOutcome & {
  imported?: ImportedPlaybook[]
  skipped?: SkippedPlaybook[]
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
  const { call, isPending, error, reset } = useCallable<CreateRequestResult>(
    CREATE_REQUEST,
    'This request could not be submitted.',
  )

  const createRequest = useCallback(
    (input: {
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
    }) =>
      call({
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
      }),
    [call],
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
  const { call, isPending, error, reset } = useCallable<RouteRequestResult>(
    ROUTE_REQUEST,
    'This request could not be re-routed.',
  )

  const routeRequest = useCallback(
    (input: { requestKey: string }) =>
      call({
        request_key: input.requestKey,
      }),
    [call],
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
  const { call, isPending, error, reset } = useCallable<ChangeStatusResult>(
    CHANGE_REQUEST_STATUS,
    'This request could not be moved.',
  )

  const changeStatus = useCallback(
    (input: {
      requestKey: string
      status?: 'new' | 'progress' | 'waiting' | 'done'
      stage?: string
      waitingOn?: 'requester' | 'legal'
      note?: string
      byMemberKey?: string
    }) =>
      call({
        request_key: input.requestKey,
        status: input.status,
        stage: input.stage,
        waiting_on: input.waitingOn,
        note: input.note,
        by_member_key: input.byMemberKey,
      }),
    [call],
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
  const { call, isPending, error, reset } = useCallable<PostActivityResult>(
    POST_REQUEST_ACTIVITY,
    'This could not be posted.',
  )

  const postActivity = useCallback(
    (input: {
      requestKey: string
      kind: 'reply' | 'comment' | 'note'
      body: string
      whoMemberKey?: string
      messageSubject?: string
      via?: string
      toName?: string
      /** an array of strings on the automation side — never joined into one */
      links?: string[]
    }) =>
      call({
        request_key: input.requestKey,
        kind: input.kind,
        body: input.body,
        who_member_key: input.whoMemberKey,
        message_subject: input.messageSubject,
        via: input.via,
        to_name: input.toName,
        links: input.links,
      }),
    [call],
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
  const { call, isPending, error, reset } = useCallable<CheckDetailsResult>(
    CHECK_REQUEST_DETAILS,
    'This request’s details could not be checked.',
  )

  const checkDetails = useCallback(
    (input: { requestKey: string }) =>
      call({
        request_key: input.requestKey,
      }),
    [call],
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
  const { call, isPending, error, reset } = useCallable<ImportFromEbResult>(
    IMPORT_PLAYBOOKS_FROM_EB,
    'These playbooks could not be imported.',
  )

  const importFromEb = useCallback(
    (input: { artifactIds: string[]; ownerMemberKey?: string; keyPrefix?: string }) =>
      call({
        // an array of strings on the automation side — never joined into one
        artifact_ids: input.artifactIds,
        owner_member_key: input.ownerMemberKey,
        key_prefix: input.keyPrefix,
      }),
    [call],
  )

  return { importFromEb, isPending, error, reset }
}
