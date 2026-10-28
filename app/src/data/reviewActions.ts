// The five review and contract automations the app calls, one wrapper each.
//
// They follow the same rules as ./playbookActions.ts, measured against a live dataSource:
//
//   1. `context` and `storedInputs` go on the wire WHOLE. An `inputs` short of
//      version / runtimeConnections / synchronous is refused with
//      `forbidden datasource : invalid input`, an error that names no field.
//   2. `parameters` REPLACES the stored `{{ }}` templates. A spread that leaves them
//      is not refused — the automation runs on the literal string `"{{contract_key}}"`
//      and fails somewhere downstream, far from here.
//
// Each of these five returns `{success, message, ...}` and says no by setting
// `success: false` with a 200 — never by failing the call. So the outcome is decided
// here, once, and thrown; a component's `catch` reads it with `failureMessage` from
// './playbookActions' (re-exported by '@/data'), which also keeps a failed CALL's raw
// `[UAFetchError] … : [id]` line out of the toast.
//
// Each value goes in its DECLARED type: `replace` is a boolean and `clause_keys` an
// array of strings on the automation side. `String(x)` reaches the field as text and the
// run fails to cast it — a 500 that still typechecks and builds green.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

import {
  COMPLETE_REVIEW,
  DECIDE_CLAUSE,
  MATCH_CONTRACT,
  OPEN_CONTRACT_FROM_REQUEST,
  START_REVIEW,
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

/** What every one of the five returns. The rest of each shape is declared per wrapper. */
type AutomationOutcome = {
  success?: boolean
  message?: string
}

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
 * The one place an automation's outcome is decided.
 *
 * Tests for the FAILING value, not for truthiness: `if (!result.success)` would also
 * throw for an output that carries no `success` field, failing every good call. All five
 * of these declare one, so the test is exact. Carries the automation's own `message`.
 */
function unwrap<T extends AutomationOutcome>(envelope: unknown, fallback: string): T {
  const result = ((envelope as { response?: T } | null)?.response ?? {}) as T
  if (result.success === false) {
    throw new Error(result.message || fallback)
  }
  return result
}

/**
 * Start the review of a contract against its playbook. Answers the playbook and version
 * it used and how many review clauses it created. `replace` is sent as a boolean.
 */
export function useStartReview() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const startReview = useCallback(
    async (input: { contractKey: string; byMemberKey?: string; replace?: boolean }) => {
      const envelope = await mutateAsync({
        data: {
          context: START_REVIEW.context,
          id: START_REVIEW.id,
          inputs: {
            ...START_REVIEW.storedInputs,
            parameters: {
              __internals__: internals(),
              contract_key: input.contractKey,
              by_member_key: input.byMemberKey,
              // boolean on the automation side — never String(b)
              replace: input.replace,
            },
          },
          options: {},
        },
      })
      return unwrap<StartReviewResult>(envelope, 'The review could not be started.')
    },
    [mutateAsync],
  )

  return { startReview, isPending, error, reset }
}

/**
 * Set the status, decision or note of one or more review clauses at once. Answers how
 * many were updated and the contract's review counts after the change.
 */
export function useDecideClause() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const decideClause = useCallback(
    async (input: {
      clauseKeys: string[]
      byMemberKey: string
      status?: string
      decision?: string
      decisionNote?: string
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: DECIDE_CLAUSE.context,
          id: DECIDE_CLAUSE.id,
          inputs: {
            ...DECIDE_CLAUSE.storedInputs,
            parameters: {
              __internals__: internals(),
              // an array of strings on the automation side — never joined into one
              clause_keys: input.clauseKeys,
              by_member_key: input.byMemberKey,
              status: input.status,
              decision: input.decision,
              decision_note: input.decisionNote,
            },
          },
          options: {},
        },
      })
      return unwrap<DecideClauseResult>(envelope, 'This decision could not be saved.')
    },
    [mutateAsync],
  )

  return { decideClause, isPending, error, reset }
}

/**
 * Finish a contract's review: answers the first-pass summary, the flags it raised, and
 * how many review clauses were left without a position.
 */
export function useCompleteReview() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const completeReview = useCallback(
    async (input: { contractKey: string; byMemberKey?: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: COMPLETE_REVIEW.context,
          id: COMPLETE_REVIEW.id,
          inputs: {
            ...COMPLETE_REVIEW.storedInputs,
            parameters: {
              __internals__: internals(),
              contract_key: input.contractKey,
              by_member_key: input.byMemberKey,
            },
          },
          options: {},
        },
      })
      return unwrap<CompleteReviewResult>(envelope, 'The review could not be completed.')
    },
    [mutateAsync],
  )

  return { completeReview, isPending, error, reset }
}

/**
 * Match a contract to a playbook, optionally naming the one to use (`playbookKey`).
 * Answers the matched `playbook_key`, and `candidates` to choose from.
 */
export function useMatchContract() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const matchContract = useCallback(
    async (input: { contractKey: string; playbookKey?: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: MATCH_CONTRACT.context,
          id: MATCH_CONTRACT.id,
          inputs: {
            ...MATCH_CONTRACT.storedInputs,
            parameters: {
              __internals__: internals(),
              contract_key: input.contractKey,
              playbook_key: input.playbookKey,
            },
          },
          options: {},
        },
      })
      return unwrap<MatchContractResult>(
        envelope,
        'This contract could not be matched to a playbook.',
      )
    },
    [mutateAsync],
  )

  return { matchContract, isPending, error, reset }
}

/**
 * Open a contract from an intake request. Answers the contract's key, its matched
 * `playbook_key`, and `candidates` to choose from.
 */
export function useOpenContractFromRequest() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const openContractFromRequest = useCallback(
    async (input: { requestKey: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: OPEN_CONTRACT_FROM_REQUEST.context,
          id: OPEN_CONTRACT_FROM_REQUEST.id,
          inputs: {
            ...OPEN_CONTRACT_FROM_REQUEST.storedInputs,
            parameters: {
              __internals__: internals(),
              request_key: input.requestKey,
            },
          },
          options: {},
        },
      })
      return unwrap<OpenContractFromRequestResult>(
        envelope,
        'A contract could not be opened from this request.',
      )
    },
    [mutateAsync],
  )

  return { openContractFromRequest, isPending, error, reset }
}
