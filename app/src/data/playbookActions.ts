// The four playbook automations the app calls, one wrapper each.
//
// Every wrapper follows the same two rules, both measured against a live dataSource:
//
//   1. `context` and `storedInputs` go on the wire WHOLE. An `inputs` short of
//      version / runtimeConnections / synchronous is refused with
//      `forbidden datasource : invalid input`, an error that names no field.
//   2. `parameters` REPLACES the stored `{{ }}` templates. A spread that leaves them
//      is not refused — the automation runs on the literal string `"{{playbook_key}}"`
//      and fails somewhere downstream, far from here.
//
// And the rule that makes these wrappers worth having at all: **a refused automation
// still answers HTTP 200.** Each of these four returns `{success, message, ...}` and
// says no by setting `success: false` — never by failing the call. So the outcome is
// decided here, once, and thrown, which is what lets a component write
// `await publish(...)` and trust the next line. Without it the app reports success for
// work that never happened: publish validation refusing a playbook, or archive
// downgrading a delete, would both look like wins.
//
// Each value goes in its DECLARED type. `number` and `from_version` are integers on the
// automation side; `String(n)` reaches the field as text and the run fails to cast it —
// a 500 that still typechecks and builds green.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

import {
  ARCHIVE_PLAYBOOK,
  DUPLICATE_PLAYBOOK,
  PUBLISH_PLAYBOOK,
  RESTORE_PLAYBOOK_VERSION,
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

/** What every one of the four returns. The rest of each shape is declared per wrapper. */
type AutomationOutcome = {
  success?: boolean
  message?: string
}

/** A clause the publish validation refused, and which of its wordings are empty. */
export type PublishProblem = {
  clause_key: string
  missing: string[]
}

export type PublishResult = AutomationOutcome & {
  playbook_key?: string
  version_number?: number
  version_key?: string
  problems?: PublishProblem[]
}

export type DuplicateResult = AutomationOutcome & {
  playbook_key?: string
  name?: string
  clauses_copied?: number
}

export type ArchiveResult = AutomationOutcome & {
  playbook_key?: string
  /** `archive`, `unarchive`, `delete`, or `none` when nothing was done. */
  action_taken?: string
  open_contracts?: number
  /**
   * `"archive"` when a delete was refused and archived instead, `""` when nothing was
   * downgraded. Always present — a single terminal cannot conditionally drop a key — so
   * test it for a VALUE, never for presence.
   */
  downgraded_to?: string
}

export type RestoreResult = AutomationOutcome & {
  playbook_key?: string
  restored_from_version?: number
  clauses_updated?: number
  clauses_created?: number
  clauses_deleted?: number
  /** Clauses kept although the snapshot dropped them, because a review cites them. */
  kept_cited?: string[]
}

/**
 * The one place an automation's outcome is decided.
 *
 * Tests for the FAILING value, not for truthiness: `if (!result.success)` would also
 * throw for an automation whose output carries no `success` field, failing every good
 * call. All four of these declare one, so the test is exact.
 *
 * Carries the automation's own `message` — it is written for a person and names the real
 * problem ("Cannot delete: 1 open contract uses this playbook"). A generic sentence
 * throws that away.
 */
function unwrap<T extends AutomationOutcome>(envelope: unknown, fallback: string): T {
  const result = ((envelope as { response?: T } | null)?.response ?? {}) as T
  if (result.success === false) {
    // The whole outcome rides along on the error. A refusal is not just a
    // sentence: publish validation also names the clauses it refused, on
    // `problems`, and a screen that wants to point at them has no other way to
    // reach them once this has thrown. `failureMessage` is unaffected.
    throw Object.assign(new Error(result.message || fallback), { result })
  }
  return result
}

/**
 * The outcome carried by a thrown refusal, for a `catch` that wants more than
 * the sentence — the clauses a publish refused, say. `undefined` when the call
 * never landed, because then there is no outcome to read.
 */
export function failureResult<T extends AutomationOutcome>(failure: unknown): T | undefined {
  return (failure as { result?: T } | null)?.result
}

/**
 * The readable reason behind a failure, for a component's `catch`.
 *
 * One `catch` sees two endings. A call that LANDED and said no was rethrown above as a
 * plain Error whose `.message` is already the automation's words. A call that never
 * landed rejects with the network layer's error, whose `.message` is the raw
 * `[UAFetchError] … : [id]` log line — an internal URL and a request id, shown to a
 * lawyer. The human sentence is on `.payload`. Tell them apart by which carries one.
 */
export function failureMessage(failure: unknown, fallback: string): string {
  const payload = (failure as { payload?: { message?: string; errorMessage?: string } })
    ?.payload
  if (payload) {
    return payload.message || payload.errorMessage || fallback
  }
  if (failure instanceof Error) {
    return failure.message
  }
  return fallback
}

/**
 * Publish a playbook: snapshot its clauses as the next version and set it live.
 *
 * Rejects when validation refuses — a clause missing a title, starting position,
 * not-acceptable line or first fallback. The thrown message names the count; the
 * refused clauses are on the result's `problems`, which a caller that wants to point
 * at them should read from a caught `PublishResult` instead of this wrapper's throw.
 */
export function usePublishPlaybook() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const publish = useCallback(
    async (input: { playbookKey: string; changeNote?: string; byMemberKey?: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: PUBLISH_PLAYBOOK.context,
          id: PUBLISH_PLAYBOOK.id,
          inputs: {
            ...PUBLISH_PLAYBOOK.storedInputs,
            parameters: {
              __internals__: internals(),
              playbook_key: input.playbookKey,
              change_note: input.changeNote,
              by_member_key: input.byMemberKey,
            },
          },
          options: {},
        },
      })
      return unwrap<PublishResult>(envelope, 'This playbook could not be published.')
    },
    [mutateAsync],
  )

  return { publish, isPending, error, reset }
}

/** Copy a playbook and its clauses as a new draft at version 1. */
export function useDuplicatePlaybook() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const duplicate = useCallback(
    async (input: {
      sourcePlaybookKey: string
      name?: string
      newPlaybookKey?: string
      ownerMemberKey?: string
      /** Copy from this version's snapshot instead of the live clause rows. */
      fromVersion?: number
    }) => {
      const envelope = await mutateAsync({
        data: {
          context: DUPLICATE_PLAYBOOK.context,
          id: DUPLICATE_PLAYBOOK.id,
          inputs: {
            ...DUPLICATE_PLAYBOOK.storedInputs,
            parameters: {
              __internals__: internals(),
              source_playbook_key: input.sourcePlaybookKey,
              name: input.name,
              new_playbook_key: input.newPlaybookKey,
              owner_member_key: input.ownerMemberKey,
              // integer on the automation side — never String(n)
              from_version: input.fromVersion,
            },
          },
          options: {},
        },
      })
      return unwrap<DuplicateResult>(envelope, 'This playbook could not be duplicated.')
    },
    [mutateAsync],
  )

  return { duplicate, isPending, error, reset }
}

/**
 * Archive, unarchive, or delete a playbook.
 *
 * A delete the rules refuse does NOT reject: the automation archives instead and answers
 * `success: true` with `downgraded_to: "archive"` and the open-contract count. So a
 * caller that offers Delete must read `downgraded_to` off the result and say what really
 * happened — a toast reading "Deleted" after a downgrade is a lie the user acts on.
 */
export function useArchivePlaybook() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const archive = useCallback(
    async (input: { playbookKey: string; action: 'archive' | 'unarchive' | 'delete' }) => {
      const envelope = await mutateAsync({
        data: {
          context: ARCHIVE_PLAYBOOK.context,
          id: ARCHIVE_PLAYBOOK.id,
          inputs: {
            ...ARCHIVE_PLAYBOOK.storedInputs,
            parameters: {
              __internals__: internals(),
              playbook_key: input.playbookKey,
              action: input.action,
            },
          },
          options: {},
        },
      })
      return unwrap<ArchiveResult>(envelope, 'This playbook could not be changed.')
    },
    [mutateAsync],
  )

  return { archive, isPending, error, reset }
}

/**
 * Put an earlier version's clauses back, in place.
 *
 * A restore is unpublished work: it does not move `version` or `published_version`, so
 * the screen must keep showing the published number until someone publishes again. Any
 * clause a contract review cites survives even when the snapshot dropped it, and comes
 * back in `kept_cited` — worth showing, since the restore did not fully undo.
 */
export function useRestorePlaybookVersion() {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const restore = useCallback(
    async (input: { playbookKey: string; number: number; byMemberKey?: string }) => {
      const envelope = await mutateAsync({
        data: {
          context: RESTORE_PLAYBOOK_VERSION.context,
          id: RESTORE_PLAYBOOK_VERSION.id,
          inputs: {
            ...RESTORE_PLAYBOOK_VERSION.storedInputs,
            parameters: {
              __internals__: internals(),
              playbook_key: input.playbookKey,
              // integer on the automation side — never String(n)
              number: input.number,
              by_member_key: input.byMemberKey,
            },
          },
          options: {},
        },
      })
      return unwrap<RestoreResult>(envelope, 'This version could not be restored.')
    },
    [mutateAsync],
  )

  return { restore, isPending, error, reset }
}
