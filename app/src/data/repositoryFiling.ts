// Where a signed copy was filed (LB-862, the signed card): `Legal Repository | Filing`
// (automation 6afb456e3f798f3a6f5f5042). Clavia files each signed document of a DocuSign envelope
// in the Repository on its own (legal-repository-import.add-signed-in-clavia); this one call asks
// what became of them, for the signed card (legal-document.r.a-signed-document-shows-a-card-not-a-preview).
//
//   {envelopeId}  → {ok, error, forbidden, filings: [{requestDocumentId, state, repositoryDocumentId,
//                    documentName, step?, reason?}]}
//
// - `envelopeId` is DocuSign's own id (`request.envelopes[].docusign.envelopeId`), never ours
//   (the version's signedCopy `env_…`), which answers no filing. No `op`: the automation does this alone.
// - `step` and `reason` are left out of a filing that has none.
// - Not legal: `{ok: false, forbidden: true, error: "Only the legal team can use the Repository."}`.
//   Blank id: `{ok: false, error: "Give the envelope's DocuSign id."}`. Unknown id: `{ok: true, filings: []}`.
//
// The answer is `{ok, error, …}` as every Repository callable's is: anything but `ok === true` is
// a refusal (repository.ts `refusalOf`). The signed card draws the plain card, with no Repository
// at all, for a refusal, a failed call and no filing alike (SignedDocumentCard `signedCardState`).
// Every filing ends: one that has not moved 31 minutes after its envelope arrived is ended
// `not-added`, `unreadable` (LB-1044), so `in-process` is never for ever.
//
// THE BINDING. An app calls an automation only through a dataSource made for it (`create_datasource`,
// automation-integration skill), which writes its block into ./callables.ts (`LEGAL_REPOSITORY_FILING`).
// The block is UAT's, like every other binding: the UAT→QA changeset carries the automation to QA
// with the same id. Where the automation or its dataSource is missing, the call fails and the card
// is the plain one: no toast, no retry.
//
// IT ASKS UNTIL THE FILING ENDS. A filing is read again every few seconds for its first
// `FILING_FAST_MS`, then every `FILING_SLOW_POLL_MS`, until it is filed or not filed: the card says
// "Filing in the Repository…" all that while and never drops the line with no word (LB-1047,
// q.legal-document-filing-shows-as-a-line-on-the-signed-card). A failed read while it runs keeps the
// last answer and asks again slowly; a failed first read asks no more. A state this app does not
// know is read as no filing. The clock starts when the filing started (the
// caller's `startedAt`, when the signed copy was kept), not when the page opened.
import { useEffect, useMemo, useState } from 'react'
import { useExecuteWorkflowNode } from '@unifyapps/app-builder-sdk/hooks/workflow'

import type { CallableBinding } from './callable'
import { LEGAL_REPOSITORY_FILING } from './callables'
import { callRequest, readOf, refusalOf, responseOf, type RepositoryRead } from './repository'
import { SEND_FAILED, STATUS_POLL_MS, type ImportParsed } from './repositoryImport'

/** `Legal Repository | Filing` (6afb456e3f798f3a6f5f5042). */
export const REPOSITORY_FILING: CallableBinding = LEGAL_REPOSITORY_FILING

/** added: filed; in-process: being filed; not-added: refused; gone: its Repository record is gone. */
export type FilingState = 'added' | 'in-process' | 'not-added' | 'gone'

/** One signed document of the envelope, as the Repository filed it. */
export interface Filing {
  requestDocumentId: string
  state: FilingState
  /** the check running while it is filed: a step's code (`checking-signatures`) or its label; '' when left out */
  step: string
  /** why it was not filed: `not-signed`, `unreadable`, or the server's own words; '' when left out */
  reason: string
  repositoryDocumentId: string
  /** the name it is filed under in the Repository */
  documentName: string
}

export interface FilingAnswer {
  filings: Filing[]
}

type Raw = Record<string, unknown>
const str = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
const obj = (v: unknown): Raw | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : null)

const FILING_STATES: readonly FilingState[] = ['added', 'in-process', 'not-added', 'gone']
/** the other words the Repository's upload answers for a refused file (repositoryImport `stateOf`) */
const NOT_ADDED_WORDS = ['failed', 'refused']

/**
 * A filing's state, or `null` for a blank or unknown one: that filing is dropped, so the card is
 * the plain one. An unknown state is never read as "being filed", which would show Filing and ask
 * again for ever.
 */
export function filingStateOf(v: unknown): FilingState | null {
  const s = str(v).trim().toLowerCase().replace(/[_\s]/g, '-')
  if ((FILING_STATES as readonly string[]).includes(s)) return s as FilingState
  return NOT_ADDED_WORDS.includes(s) ? 'not-added' : null
}

function toFiling(raw: unknown): Filing | null {
  const f = obj(raw)
  const requestDocumentId = f ? str(f.requestDocumentId) : ''
  const state = f ? filingStateOf(f.state) : null
  if (!f || !requestDocumentId || !state) return null
  return {
    requestDocumentId,
    state,
    step: str(f.step),
    reason: str(f.reason),
    repositoryDocumentId: str(f.repositoryDocumentId),
    documentName: str(f.documentName),
  }
}

/** The one input: the envelope's DocuSign id, with no `op`. */
export const filingParams = (envelopeId: string) => ({ envelopeId })

export function parseFiling(envelope: unknown): ImportParsed<FilingAnswer> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'Where the signed copy is filed could not be read.')
  if (refused) return { ok: false, ...refused }
  return { ok: true, filings: arr(out.filings).map(toFiling).filter((f): f is Filing => f !== null) }
}

/** The reasons in the words the Repository's own upload shows them (legal-repository-import.f.reason). */
const REASON_WORDS: Record<string, string> = { 'not-signed': 'Not signed by all parties', unreadable: SEND_FAILED }

/** Why a signed copy is not filed, in plain words: a known reason code's words, else the server's own, else a line for its state. */
export function filingReason(f: Pick<Filing, 'state' | 'reason'>): string {
  const r = f.reason.trim()
  if (r) return REASON_WORDS[r.toLowerCase()] ?? r
  return f.state === 'gone' ? 'It is no longer in the Repository' : 'The Repository did not take it'
}

/** True while a filing of the answer is still being checked: the card reads it again until it lands. */
export const filingStillRuns = (answer: ImportParsed<FilingAnswer> | undefined, requestDocumentId: string) =>
  !!answer?.ok && answer.filings.some((f) => f.requestDocumentId === requestDocumentId && f.state === 'in-process')

/** How long a filing is read again every few seconds, from its start: about 2 minutes. */
export const FILING_FAST_MS = 2 * 60_000

/** How often a filing that has run longer than that is read again, until it ends. */
export const FILING_SLOW_POLL_MS = 30_000

/**
 * When to read again: while this document is still being filed, every `STATUS_POLL_MS`, or every
 * `FILING_SLOW_POLL_MS` once it has run long (`slow`); never once it ends, and never after a failed
 * first read (asking again would not change the answer). A failed read while the last answer still
 * runs asks again slowly: one dropped call never ends the line (LB-1047 review, code.1).
 */
export function filingPollMs(state: { data?: unknown; error?: unknown }, requestDocumentId: string, slow: boolean): number | false {
  if (state.data === undefined) return false
  if (!filingStillRuns(parseFiling(state.data), requestDocumentId)) return false
  return slow || state.error ? FILING_SLOW_POLL_MS : STATUS_POLL_MS
}

/** When each envelope's document was first seen being filed, so a panel closed and opened again keeps its clock. */
const runningSince = new Map<string, number>()

/** When a running filing's clock started: the filing's own start when known, else when this page first saw it run. */
export const filingSince = (startedAt: number | undefined, seenAt: number | undefined, now: number) =>
  Math.min(startedAt && startedAt > 0 ? startedAt : now, seenAt ?? now)

/** True once a filing has run `FILING_FAST_MS` from its clock's start: it is read again slowly from then. */
export const filingRanLong = (since: number, now: number) => now - since >= FILING_FAST_MS

/**
 * Where one envelope's signed documents were filed, for the signed card. Pass no `envelopeId`
 * (not legal, no DocuSign envelope) and nothing is asked. Read again while this document is being
 * filed, until it ends: fast for `FILING_FAST_MS` from `startedAt` (epoch ms: when the filing
 * started, the signed copy kept), slowly after; never after a failed read.
 */
export function useSignedFiling(envelopeId: string | undefined, requestDocumentId: string, startedAt?: number): RepositoryRead<FilingAnswer> {
  const key = `${envelopeId ?? ''}:${requestDocumentId}`
  // the key whose filing has run long: it is read again slowly
  const [slowOn, setSlowOn] = useState<string | null>(null)
  const slow = slowOn === key || (!!startedAt && filingRanLong(startedAt, Date.now()))
  // ONE request object per envelope: a request built fresh each render is a new query each render
  const request = useMemo(() => callRequest(REPOSITORY_FILING, filingParams(envelopeId ?? '')), [envelopeId])
  const { data, isLoading, error, refetch } = useExecuteWorkflowNode(request, {
    query: {
      enabled: !!envelopeId,
      // a failed call (the automation or its dataSource missing on this tenant) is the plain card
      // at once: asking again would not change the answer, only delay it
      retry: false,
      // being filed: read again as the upload card reads its batch, until it is filed or not filed,
      // or a read fails
      refetchInterval: (q: { state: { data?: unknown; error?: unknown } }) => filingPollMs(q.state, requestDocumentId, slow),
    },
  })
  const parsed = useMemo(() => (data === undefined ? undefined : parseFiling(data)), [data])
  const running = filingStillRuns(parsed, requestDocumentId)
  // the clock of a running filing: started when it started (or is first seen running), cleared once it lands
  useEffect(() => {
    if (!running) {
      if (parsed) runningSince.delete(key)
      return
    }
    const since = filingSince(startedAt, runningSince.get(key), Date.now())
    runningSince.set(key, since)
    const t = setTimeout(() => setSlowOn(key), Math.max(0, FILING_FAST_MS - (Date.now() - since)))
    return () => clearTimeout(t)
  }, [running, parsed, key, startedAt])
  // a failed read while the last answer still runs keeps that answer: the line stays, and it asks again
  const failure = running ? undefined : error
  return useMemo(() => readOf(parsed, isLoading, failure, refetch, 'Where the signed copy is filed could not be read.'), [parsed, isLoading, failure, refetch])
}
