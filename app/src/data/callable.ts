// The one place a callable automation is called from, and the one place its outcome is
// decided. Every wrapper in playbookActions / reviewActions / intakeActions goes through
// `useCallable` — none of them assembles an envelope itself.
//
// This file exists because the envelope rules below were each learned from a failure that
// named no field, and three copies of them had already drifted apart. Two of the three
// `unwrap` copies had lost the `Object.assign` that carries the outcome onto the thrown
// error, which silently made `failureResult()` useless for intake and review failures.
// One copy cannot drift.
//
// THE ENVELOPE, measured against a live dataSource:
//
//   1. `context` and `storedInputs` go on the wire WHOLE. An `inputs` short of
//      version / runtimeConnections / synchronous is refused with
//      `forbidden datasource : invalid input` — an error that names no field.
//   2. `parameters` REPLACES the stored `{{ }}` templates. A spread that leaves them is
//      NOT refused: the automation runs on the literal string `"{{playbook_key}}"` and
//      fails somewhere downstream, far from the call site.
//   3. Each value goes in its DECLARED type. A number field gets a number, a boolean a
//      boolean. The stored templates are strings, but that is the template, not the
//      field's type. `String(n)` reaches the field as text and the run fails to cast it —
//      a 500 that still typechecks and builds green. (LB-55 generates these types so
//      that becomes a compile error instead.)
//   4. A subset of `parameters` is fine: send only the fields you have.
//
// AND the rule that makes wrappers worth having at all: **a refused automation still
// answers HTTP 200.** Every one of these automations returns `{success, message, ...}`
// and says no by setting `success: false`, never by failing the call. So the outcome is
// decided here, once, and thrown — which is what lets a component write
// `await publish(...)` and trust the next line. Without it the app reports success for
// work that never happened: publish validation refusing a playbook, or archive
// downgrading a delete, would both look like wins.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

// The page every one of this app's callable dataSources is anchored to. Read off the
// dataSource itself (`interfacePageId: e_global_app-7d0745e1e831`), NOT from the
// automation-integration skill, whose example spells it `global-page-of-<id>` — that form
// is wrong for this app, and the platform's own answer is the one that has to match.
// Derived from the app id rather than pasted: a literal slug names whichever app it was
// copied from.
const PAGE_SLUG = `e_global_${import.meta.env.VITE_APPLICATION_ID}`

/** The `__internals__` block every callable's `parameters` must carry. */
export const internals = () =>
  ({ m: 'BUILDER', s: PAGE_SLUG, c: 'PLATFORM', p: 'browser' }) as const

/**
 * The shape `callables.ts` generates for each automation.
 *
 * `useCallable` asks for a structural subset of this rather than the whole type, so the
 * generated `as const` bindings pass without an index-signature cast.
 */
export type CallableBinding = {
  readonly id: string
  // A bag of keys, not `unknown`: the SDK's own request type is
  // `{ [key: string]: unknown }`, and an `unknown` here would need a cast at the one
  // place the envelope is assembled.
  readonly context: Record<string, unknown>
  readonly automationId: string
  readonly storedInputs: object
  readonly overridable: readonly string[]
}

/** What every one of these automations returns. The rest of each shape is per-wrapper. */
export type AutomationOutcome = {
  success?: boolean
  message?: string
}

/**
 * Decide one automation's outcome.
 *
 * Tests for the FAILING value, not for truthiness: `if (!result.success)` would also
 * throw for an automation whose output carries no `success` field, failing every good
 * call. All of ours declare one, so the test is exact.
 *
 * Carries the automation's own `message` — it is written for a person and names the real
 * problem ("Cannot delete: 1 open contract uses this playbook"). A generic sentence
 * throws that away.
 */
export function unwrap<T extends AutomationOutcome>(envelope: unknown, fallback: string): T {
  const result = ((envelope as { response?: T } | null)?.response ?? {}) as T
  if (result.success === false) {
    // The whole outcome rides along on the error. A refusal is not just a sentence:
    // publish validation also names the clauses it refused, on `problems`, and a screen
    // that wants to point at them has no other way to reach them once this has thrown.
    // `failureMessage` is unaffected.
    throw Object.assign(new Error(result.message || fallback), { result })
  }
  return result
}

/**
 * The outcome carried by a thrown refusal, for a `catch` that wants more than the
 * sentence — the clauses a publish refused, say. `undefined` when the call never landed,
 * because then there is no outcome to read.
 */
export function failureResult<T extends AutomationOutcome>(failure: unknown): T | undefined {
  const f = failure as { result?: T; envelope?: { response?: T } | null } | null
  // `unwrap` puts the outcome on `.result`; the SDK's own guard (AutomationFailedError) throws
  // first for a reported success:false and carries it on `.envelope.response` instead.
  return f?.result ?? f?.envelope?.response ?? undefined
}

/** The sentence the platform puts on every failed run of an automation, whatever the reason. */
export const WORKFLOW_FAILED = 'Workflow execution failed'

/** How an automation words a deliberate stop, as `LB | review.analyse_document` throws it. */
export const REFUSED_PREFIX = 'Refused:'

/** The body of a refused call, as the network layer carries it on `.payload`. */
type FailurePayload = {
  message?: string
  errorMessage?: string
  /** what the automation itself threw, on a run that stopped */
  rootCauseMessage?: string
  output?: { message?: string }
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
  const payload = (failure as { payload?: FailurePayload })?.payload
  if (payload) {
    if (payload.message === WORKFLOW_FAILED) {
      // An automation that STOPS (throws) rather than answering `success: false` reaches
      // the browser as a 500 whose `message` is the platform's own wrapper sentence, the
      // same for every automation and every reason. The automation's words ("Refused: the
      // snapshot … holds no scoreable clauses") ride along as the root cause. Only a
      // deliberate refusal is shown: a crash's root cause is internal text (exceptions,
      // record ids) and stays behind the wrapper sentence.
      const refusal = [payload.rootCauseMessage, payload.output?.message].find((m) => m?.startsWith(REFUSED_PREFIX))
      return refusal || payload.message
    }
    return readable(payload.message) || readable(payload.errorMessage) || fallback
  }
  if (failure instanceof Error) {
    return readable(failure.message) || fallback
  }
  return fallback
}

// a web page a server or gateway sent instead of an answer is never shown as words (LB-897)
const readable = (text: string | undefined) => (text && /^\s*<(!doctype|html|head|body)\b/i.test(text) ? '' : text)

/**
 * Call one callable automation.
 *
 * `call` takes the automation's parameters already named as the automation names them —
 * snake_case, in their declared types — and adds `__internals__` itself. Each wrapper
 * keeps its own typed input signature and maps camelCase to snake_case in its own
 * `useCallback`; this owns everything below that.
 *
 * Returns the automation's result, or throws: a refusal carrying the automation's own
 * message and outcome, or the network layer's error if the call never landed. Read either
 * with `failureMessage` / `failureResult`.
 */
export function useCallable<
  TResult extends AutomationOutcome,
  // `TInput` is the automation's OWN parameter shape, from `./automationTypes` — its
  // parameters named as the automation names them, each in its declared type. Left as
  // `Record<string, unknown>` it is the old, unchecked behaviour, so a call site that has
  // not named its input type keeps compiling.
  //
  // `__internals__` is added below, inside this function, so it is deliberately NOT part
  // of `TInput`: no wrapper passes it, and none should be able to.
  TInput extends object = Record<string, unknown>,
>(
  binding: Pick<CallableBinding, 'id' | 'context' | 'storedInputs'>,
  fallback: string,
) {
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const call = useCallback(
    async (parameters: TInput): Promise<TResult> => {
      const envelope = await mutateAsync({
        data: {
          context: binding.context,
          id: binding.id,
          inputs: {
            // WHOLE — see rule 1 above.
            ...(binding.storedInputs as Record<string, unknown>),
            // REPLACES the stored templates — see rule 2.
            parameters: { __internals__: internals(), ...parameters },
          },
          options: {},
        },
      })
      return unwrap<TResult>(envelope, fallback)
    },
    [mutateAsync, binding, fallback],
  )

  return { call, isPending, error, reset }
}
