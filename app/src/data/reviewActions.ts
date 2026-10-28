// The five review and contract automations the app calls, one wrapper each.
//
// Each wrapper names its own typed input, maps it to the automation's snake_case
// parameters, and hands them to `useCallable` from ./callable — which owns the envelope,
// the `__internals__` block and the outcome decision. Each of these five returns
// `{success, message, ...}` and says no by setting `success: false` with a 200, never by
// failing the call, so the refusal is thrown there; a component's `catch` reads it with
// `failureMessage` from './callable' (re-exported by '@/data'), which also keeps a failed
// CALL's raw `[UAFetchError] … : [id]` line out of the toast. The rules behind all of
// that are written down in ./callable.
//
// What stays here: the mapping, and the types each value goes in. `replace` is a boolean
// and `clause_keys` an array of strings on the automation side. `String(x)` reaches the
// field as text and the run fails to cast it — a 500 that still typechecks and builds
// green.

import { useCallback } from 'react'

import { type AutomationOutcome, useCallable } from './callable'
import {
  COMPLETE_REVIEW,
  DECIDE_CLAUSE,
  MATCH_CONTRACT,
  OPEN_CONTRACT_FROM_REQUEST,
  START_REVIEW,
} from './callables'

/** A playbook the contract could be reviewed against, when none was picked for it. */
export type PlaybookCandidate = {
  playbook_key: string
  name: string
}

export type StartReviewResult = AutomationOutcome & {
  contract_key?: string
  playbook_key?: string
  playbook_version?: number
  clauses_created?: number
}

/** How many of the contract's review clauses sit at each position. */
export type ReviewCounts = {
  walkaway?: number
  fallback?: number
  preferred?: number
  missing?: number
  not_in_playbook?: number
}

export type DecideClauseResult = AutomationOutcome & {
  updated?: number
  review_counts?: ReviewCounts
}

/** A point the first pass raised, under one topic. */
export type ReviewFlag = {
  k: string
  topic: string
  text: string
}

export type CompleteReviewResult = AutomationOutcome & {
  first_pass_summary?: string
  flags?: ReviewFlag[]
  /** Review clauses left without a position. */
  unscored?: number
}

/** The matched `playbook_key`, and the `candidates` a person could choose from. */
export type MatchContractResult = AutomationOutcome & {
  contract_key?: string
  playbook_key?: string
  candidates?: PlaybookCandidate[]
}

export type OpenContractFromRequestResult = MatchContractResult

/**
 * Start the review of a contract against its playbook. Answers the playbook and version
 * it used and how many review clauses it created. `replace` is sent as a boolean.
 */
export function useStartReview() {
  const { call, isPending, error, reset } = useCallable<StartReviewResult>(
    START_REVIEW,
    'The review could not be started.',
  )

  const startReview = useCallback(
    (input: { contractKey: string; byMemberKey?: string; replace?: boolean }) =>
      call({
        contract_key: input.contractKey,
        by_member_key: input.byMemberKey,
        // boolean on the automation side — never String(b)
        replace: input.replace,
      }),
    [call],
  )

  return { startReview, isPending, error, reset }
}

/**
 * Set the status, decision or note of one or more review clauses at once. Answers how
 * many were updated and the contract's review counts after the change.
 */
export function useDecideClause() {
  const { call, isPending, error, reset } = useCallable<DecideClauseResult>(
    DECIDE_CLAUSE,
    'This decision could not be saved.',
  )

  const decideClause = useCallback(
    (input: {
      clauseKeys: string[]
      byMemberKey: string
      status?: string
      decision?: string
      decisionNote?: string
    }) =>
      call({
        // an array of strings on the automation side — never joined into one
        clause_keys: input.clauseKeys,
        by_member_key: input.byMemberKey,
        status: input.status,
        decision: input.decision,
        decision_note: input.decisionNote,
      }),
    [call],
  )

  return { decideClause, isPending, error, reset }
}

/**
 * Finish a contract's review: answers the first-pass summary, the flags it raised, and
 * how many review clauses were left without a position.
 */
export function useCompleteReview() {
  const { call, isPending, error, reset } = useCallable<CompleteReviewResult>(
    COMPLETE_REVIEW,
    'The review could not be completed.',
  )

  const completeReview = useCallback(
    (input: { contractKey: string; byMemberKey?: string }) =>
      call({
        contract_key: input.contractKey,
        by_member_key: input.byMemberKey,
      }),
    [call],
  )

  return { completeReview, isPending, error, reset }
}

/**
 * Match a contract to a playbook, optionally naming the one to use (`playbookKey`).
 * Answers the matched `playbook_key`, and `candidates` to choose from.
 *
 * Without `playbookKey` it matches on the request type: ONE live playbook that applies is
 * written to the contract; SEVERAL come back as `candidates` and nothing is written — the
 * lawyer chooses, and the choice is sent back as `playbookKey`. `requestId` (the
 * legal_request row id, LB-73) names the request whose type to match on; left out, the
 * automation finds the legal_request whose `contractId` is the contract.
 *
 * LB-73: the dataSource MATCH_CONTRACT was generated before `request_id` existed, so its
 * stored templates name only `contract_key` / `playbook_key`. `parameters` replaces those
 * templates on the wire, so the field is sent all the same — only when it is given.
 */
export function useMatchContract() {
  const { call, isPending, error, reset } = useCallable<MatchContractResult>(
    MATCH_CONTRACT,
    'This contract could not be matched to a playbook.',
  )

  const matchContract = useCallback(
    (input: { contractKey: string; playbookKey?: string; requestId?: string }) =>
      call({
        contract_key: input.contractKey,
        playbook_key: input.playbookKey,
        ...(input.requestId ? { request_id: input.requestId } : {}),
      }),
    [call],
  )

  return { matchContract, isPending, error, reset }
}

/**
 * Open a contract from an intake request. Answers the contract's key, its matched
 * `playbook_key`, and `candidates` to choose from.
 *
 * LB-73: the request is named by `requestId`, the legal_request ROW id; the automation
 * refuses one whose `contractId` is already set, writes the new key back to it and logs a
 * legal_activity row. `requestKey` (its number, `RQ-1049`) is still taken as an alias when
 * no id is at hand. As with MATCH_CONTRACT, the dataSource's stored templates predate
 * `request_id`; it is sent as a replaced parameter.
 */
export function useOpenContractFromRequest() {
  const { call, isPending, error, reset } = useCallable<OpenContractFromRequestResult>(
    OPEN_CONTRACT_FROM_REQUEST,
    'A contract could not be opened from this request.',
  )

  const openContractFromRequest = useCallback(
    (input: { requestId: string; requestKey?: string } | { requestId?: string; requestKey: string }) =>
      call({
        ...(input.requestId ? { request_id: input.requestId } : {}),
        ...(input.requestKey ? { request_key: input.requestKey } : {}),
      }),
    [call],
  )

  return { openContractFromRequest, isPending, error, reset }
}
