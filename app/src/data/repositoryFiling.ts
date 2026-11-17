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
//
// THE BINDING. An app calls an automation only through a dataSource made for it (`create_datasource`,
// automation-integration skill), which writes its block into ./callables.ts (`LEGAL_REPOSITORY_FILING`).
// The block is UAT's, like every other binding: the UAT→QA changeset carries the automation to QA
// with the same id. Where the automation or its dataSource is missing, the call fails and the card
// is the plain one: no toast, no retry.
//
// IT STOPS ASKING. A filing is read again every few seconds while it runs, and never for ever: not
// after a failed read, and not once it has run for `FILING_POLL_CAP_MS`. A filing that runs that
// long, or one in a state this app does not know, is read as no filing, so the plain signed card
// shows: no "timed out" line of our own (the design has none).
import { useEffect, useMemo, useState } from 'react'
import { useExecuteWorkflowNode } from '@unifyapps/app-builder-sdk/hooks/workflow'

import type { CallableBinding } from './callable'
import { LEGAL_REPOSITORY_FILING } from './callables'
import { callRequest, readOf, refusalOf, responseOf, type RepositoryRead } from './repository'
import { CHECK_STEPS, SEND_FAILED, STATUS_POLL_MS, type ImportParsed } from './repositoryImport'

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

/** The six check steps by the codes the server keeps them under (the Import automation's STEPS). */
const STEP_CODES = ['reading', 'recognising-text', 'checking-signatures', 'checking-duplicates', 'matching', 'extracting'] as const

/**
 * The design's four filing steps (SignedDocumentState.html, Filing) that each server step stands
 * under, from 0: Received the signed copy, Checking every signature, Filing it in the Repository,
 * Linking it to the request.
 *
 *   reading, recognising-text                  → 0  Received the signed copy (the copy is being read in)
 *   checking-signatures                        → 1  Checking every signature
 *   checking-duplicates, matching, extracting  → 2  Filing it in the Repository (the Repository's own checks
 *                                                    before the record is made)
 *
 * No server step is the link to the request: that is the last thing the filing does, so step 3 shows
 * pending until the answer turns `added` and the filed card takes the working card's place.
 */
const DESIGN_STEP_OF: readonly number[] = [0, 0, 1, 2, 2, 2]

/** Which of the design's four steps a filing is on, from 0: by its code, its label (`CHECK_STEPS`) or its number from 1; 0 when none is known. */
export function filingStepAt(step: string): number {
  const s = step.trim().toLowerCase()
  const byCode = (STEP_CODES as readonly string[]).indexOf(s)
  if (byCode >= 0) return DESIGN_STEP_OF[byCode]
  const byLabel = (CHECK_STEPS as readonly string[]).findIndex((l) => l.toLowerCase() === s)
  if (byLabel >= 0) return DESIGN_STEP_OF[byLabel]
  const n = Number(s)
  return s && Number.isInteger(n) && n >= 1 && n <= STEP_CODES.length ? DESIGN_STEP_OF[n - 1] : 0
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

/** How long a filing may run before the card stops asking and shows the plain card: about 2 minutes. */
export const FILING_POLL_CAP_MS = 2 * 60_000

/**
 * When to read again: every `STATUS_POLL_MS` while this document is still being filed, never after a
 * failed read (asking again would not change the answer), and never once it has run too long (`gaveUp`).
 */
export function filingPollMs(state: { data?: unknown; error?: unknown }, requestDocumentId: string, gaveUp: boolean): number | false {
  if (gaveUp || state.error || state.data === undefined) return false
  return filingStillRuns(parseFiling(state.data), requestDocumentId) ? STATUS_POLL_MS : false
}

/** The answer with this document's running filing taken out, once the card gave up on it: the plain card. */
export const withoutStuckFiling = (answer: FilingAnswer, requestDocumentId: string): FilingAnswer => ({
  filings: answer.filings.filter((f) => !(f.requestDocumentId === requestDocumentId && f.state === 'in-process')),
})

/** When each envelope's document was first seen being filed, so a panel closed and opened again keeps its clock. */
const runningSince = new Map<string, number>()

/**
 * Where one envelope's signed documents were filed, for the signed card. Pass no `envelopeId`
 * (not legal, no DocuSign envelope) and nothing is asked. Read again while this document is being
 * filed, for `FILING_POLL_CAP_MS` at most; after that, and after a failed read, it asks no more.
 */
export function useSignedFiling(envelopeId: string | undefined, requestDocumentId: string): RepositoryRead<FilingAnswer> {
  const key = `${envelopeId ?? ''}:${requestDocumentId}`
  // the key the card gave up on: its running filing is read as none
  const [gaveUpOn, setGaveUpOn] = useState<string | null>(null)
  const gaveUp = gaveUpOn === key
  // ONE request object per envelope: a request built fresh each render is a new query each render
  const request = useMemo(() => callRequest(REPOSITORY_FILING, filingParams(envelopeId ?? '')), [envelopeId])
  const { data, isLoading, error, refetch } = useExecuteWorkflowNode(request, {
    query: {
      enabled: !!envelopeId,
      // a failed call (the automation or its dataSource missing on this tenant) is the plain card
      // at once: asking again would not change the answer, only delay it
      retry: false,
      // being filed: read again as the upload card reads its batch, until it is filed, not filed,
      // a read fails or it has run too long
      refetchInterval: (q: { state: { data?: unknown; error?: unknown } }) => filingPollMs(q.state, requestDocumentId, gaveUp),
    },
  })
  const parsed = useMemo(() => (data === undefined ? undefined : parseFiling(data)), [data])
  const running = filingStillRuns(parsed, requestDocumentId)
  // the clock of a running filing: started when it is first seen running, cleared once it lands
  useEffect(() => {
    if (!running) {
      if (parsed) runningSince.delete(key)
      return
    }
    const since = runningSince.get(key) ?? Date.now()
    runningSince.set(key, since)
    const t = setTimeout(() => setGaveUpOn(key), Math.max(0, FILING_POLL_CAP_MS - (Date.now() - since)))
    return () => clearTimeout(t)
  }, [running, parsed, key])
  return useMemo(() => {
    const read = readOf(parsed, isLoading, error, refetch, 'Where the signed copy is filed could not be read.')
    return gaveUp && read.data ? { ...read, data: withoutStuckFiling(read.data, requestDocumentId) } : read
  }, [parsed, isLoading, error, refetch, gaveUp, requestDocumentId])
}
