// useCallable's twin for the Legal Template automations (Read, Change, Manage, Comments).
//
// The envelope is the same as every other callable's (callable.ts, rules 1–4): context and
// storedInputs go on the wire whole, parameters replace the stored templates and carry
// __internals__, each value in its declared type. Only the outcome differs. These
// automations answer `{ok, code, error, data}`, not `{success, message}`, so callable.ts's
// `unwrap` — which throws only on `success === false` — would let every refusal through as
// a success. Here a refusal is anything that is not `ok: true`.
//
// Doc answers like LEGAL_DOCUMENT_DOC_API (`{ok, body, status, error}`) and goes through the
// Doc API path, not through this file.
//
// The code map is the backend's codes to the screens' own (TemplateErrorCode in
// clavia/templates/api/_shared.ts), so a screen that already handles a stand-in refusal
// handles the real one the same way. `backendCode` rides along for the screens that must
// tell two `conflict`s apart (a taken name from a lost race).

import { useCallback, useEffect, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { executeWorkflowNode, useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { internals, type CallableBinding } from '@/data/callable'
import { TemplateError, type TemplateErrorCode } from '@/clavia/templates/api/_shared'

/** What every Legal Template automation answers. */
export type TemplateAnswer<T> = { ok?: boolean; code?: string; error?: string; data?: T }

/** The backend's refusal codes, as the screens name them. An unknown code is 'failed'. */
export const TEMPLATE_CODE: Readonly<Record<string, TemplateErrorCode>> = {
  not_found: 'not-found',
  deleted: 'not-found',
  not_available: 'not-found',
  forbidden: 'not-allowed',
  needs_permission: 'not-allowed',
  read_only: 'read-only',
  word_mode: 'word-mode',
  invalid: 'empty',
  conflict: 'failed',
}

/** The sentence shown when the service said no but gave no words of its own. */
export const NO_ANSWER = 'The template service did not answer.'

/** A refusal from a Legal Template automation: the screens' code, the words, and the backend's own code. */
export type TemplateRefusal = TemplateError & { backendCode?: string; noAnswer?: boolean }

/**
 * Decide one Legal Template automation's outcome.
 *
 * Tests for `ok === true`, not for a missing `ok`: an answer with no `ok` at all is not a
 * success either — a gateway page or an empty body would otherwise pass as one.
 */
export function templateOutcome<T>(envelope: unknown): T {
  const response = (envelope as { response?: unknown } | null)?.response
  const r = (response && typeof response === 'object' ? response : {}) as TemplateAnswer<T>
  if (r.ok !== true) {
    const code = r.code ?? ''
    // no answer at all (an empty or 204 body, which the SDK reads as '' or {}): nothing says the call did not land
    const noAnswer = r.ok === undefined && !r.code && !r.error
    throw Object.assign(new TemplateError(TEMPLATE_CODE[code] ?? 'failed', r.error || NO_ANSWER), { backendCode: r.code, ...(noAnswer ? { noAnswer: true } : {}) })
  }
  return r.data as T
}

/**
 * Did the call end with no answer, so the write may or may not have landed? True for a call that never landed (the
 * network layer's error: a 502, a 504, a dropped connection) and for an envelope with no answer in it. False for a
 * refusal, which is the server's own answer. Kept apart from the code so every screen that reads `failed` still works.
 */
export const isNoAnswer = (failure: unknown): boolean => !(failure instanceof TemplateError) || !!(failure as { noAnswer?: boolean }).noAnswer

/** The backend's own code on a refusal, for a screen that must tell two conflicts apart. */
export const backendCodeOf = (failure: unknown): string | undefined => (failure as TemplateRefusal | null)?.backendCode

/** The server's codes for a template that is not there any more, whatever it was called (the guide's own words). */
const GONE_BACKEND = ['not_found', 'deleted', 'not_available']

/**
 * What a refused write leaves the screens holding, so the page that sent it reads the template again.
 *
 * A template the server says is gone is read again, and the read answers not-found, so the page becomes the book's
 * gone-template state with the way back to the list
 * (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends). A conflict, or a call that never
 * answered, reads again too, as before; a refusal that changed nothing reads nothing.
 *
 * Only a code the server sent decides: a refusal this app made on its own (a value off the book's lists, a paragraph
 * or a thread that went) carries no `backendCode`, so the page is never read as deleted for one of those.
 */
export function templateRefused(failure: unknown): void {
  const code = backendCodeOf(failure)
  if (GONE_BACKEND.includes(code ?? '') || code === 'conflict' || isNoAnswer(failure)) templateWritten()
}

/** The request one Legal Template call sends: the binding whole, the parameters in place of its templates. */
export function templateRequest(binding: Pick<CallableBinding, 'id' | 'context' | 'storedInputs'>, parameters: object) {
  return {
    context: binding.context,
    id: binding.id,
    inputs: {
      ...(binding.storedInputs as Record<string, unknown>),
      parameters: { __internals__: internals(), ...parameters },
    },
    options: {},
  }
}

/** Call one Legal Template automation; resolves with its `data`, or throws a TemplateError. */
export function useTemplateCall<T>(binding: Pick<CallableBinding, 'id' | 'context' | 'storedInputs'>) {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const call = useCallback(
    async (parameters: Record<string, unknown>): Promise<T> => templateOutcome<T>(await mutateAsync({ data: templateRequest(binding, parameters) })),
    [mutateAsync, binding],
  )
  return { call, isPending }
}

/* ------------------------------------------------------------------ the caller, for plain async functions */

// The Templates api (clavia/templates/api/*) is plain async functions, called from a row menu, a
// Status cell, a dialog and Name ▾ on the page, most of them outside any component. A hook would
// make each of those a component that passes `call` down. So the Templates screen binds ONE
// caller instead (`useTemplateCalls`), and the api functions call through it.
//
// `meta` (apiDomain, the app's headers) goes on every call, as the SDK's own paths send it. Read in
// @unifyapps/app-builder-sdk's dist (LB-1544): useExecuteWorkflowNodeMutation takes
// `queryClient.getDefaultOptions().mutations?.meta` (useGetMutationMeta), and a query's queryFn
// passes its own context `meta` on (getExecuteWorkflowNodeQueryOptions: `queryFn: ({ signal, meta })`).
// So a read passes its queryFn's `meta`, and a write (no meta given) takes the mutations default. A
// direct executeWorkflowNode inherits neither, as chatCase.ts's History read says.
//
// After a write every Templates read is read again, so the list and an open page show the server's
// answer; after a delete the cached page reads are dropped, so a gone template never opens from cache.

/** How one call is sent: a read's own `meta` and abort signal. */
export type TemplateSendOptions = { signal?: AbortSignal; meta?: Record<string, unknown> }

/** Sends one request and answers the raw envelope. The real one is executeWorkflowNode; a test fakes it. */
export type TemplateSend = (request: ReturnType<typeof templateRequest>, options: TemplateSendOptions) => Promise<unknown>

/** The query key every Templates read starts with, so one write can re-read them all. */
export const TEMPLATE_READS = 'legal-template'

type Bound = { send: TemplateSend; written: () => void; removed: () => void }
let bound: Bound | null = null

/** Binds the caller (the screen does it; a test binds a fake send). `null` unbinds. */
export function bindTemplateCalls(next: { send: TemplateSend; written?: () => void; removed?: () => void } | null) {
  bound = next ? { send: next.send, written: next.written ?? (() => undefined), removed: next.removed ?? (() => undefined) } : null
}

/** The sentence when no screen has bound the caller: nothing was sent. */
export const NOT_CONNECTED = 'The template service is not connected.'

/** Calls one Legal Template automation through the bound caller; resolves with its `data`, or throws a TemplateError. */
export async function callTemplate<T>(
  binding: Pick<CallableBinding, 'id' | 'context' | 'storedInputs'>,
  parameters: object,
  options: TemplateSendOptions = {},
): Promise<T> {
  if (!bound) throw new TemplateError('failed', NOT_CONNECTED)
  return templateOutcome<T>(await bound.send(templateRequest(binding, parameters), options))
}

/** A write went through: every Templates read is read again. */
export const templateWritten = () => bound?.written()

/** A template went: the cached page reads are dropped, then every Templates read is read again. */
export const templateRemoved = () => {
  bound?.removed()
  bound?.written()
}

/**
 * The retry every Templates read uses: a refusal is an answer, never retried; a call that did not
 * land is tried once more.
 */
export const templateRetry = (failures: number, error: unknown) => failures < 1 && !(error instanceof TemplateError)

let holders = 0

/**
 * Binds the caller to this app's provider, at the top of the Templates screen and of a template
 * page. It binds during render, not in an effect: a child's read starts in the child's effect,
 * which runs before its parent's. The last one to unmount unbinds it, once no remount follows.
 */
export function useTemplateCalls() {
  const queryClient = useQueryClient()
  const binding = useMemo(
    () => ({
      send: ((request, { signal, meta }) =>
        executeWorkflowNode(request, { meta: meta ?? queryClient.getDefaultOptions().mutations?.meta }, signal)) as TemplateSend,
      written: () => void queryClient.invalidateQueries({ queryKey: [TEMPLATE_READS] }),
      removed: () => queryClient.removeQueries({ queryKey: [TEMPLATE_READS, 'get'] }),
    }),
    [queryClient],
  )
  bindTemplateCalls(binding)
  useEffect(() => {
    holders++
    // again here: a remount (StrictMode's too) follows a cleanup that may have unbound it
    bindTemplateCalls(binding)
    return () => {
      holders--
      // unbind a beat later, and only if no screen took the caller again: a remount (StrictMode's
      // too) runs every cleanup, then the children's effects (which start the reads) before this
      // hook's own, so an unbind now would refuse the list's first read (LB-1583)
      queueMicrotask(() => {
        if (!holders) bindTemplateCalls(null)
      })
    }
  }, [binding])
}
