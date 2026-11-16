// The document panel's card for the version on show once a document is signed, in place of a
// Word preview (legal-document.r.a-signed-document-shows-a-card-not-a-preview): what comes back
// from signing is a PDF, and the panel previews Word files, so trying to draw it broke the pane
// (f.2026-11-15-the-panel-breaks-on-a-signed-pdf). Built from the PM's design handoff
// (prototype/handoff/signed-state/SignedDocumentState.html, book PR #659) and Apoorva Ankit's
// answers on LB-862 (Atlas e_91d5cf78939848f2bb316218):
//   1. no extra "Signed" label or "The signed copy is kept on this request" line of its own —
//      "no, keep what it is today in the design" (Apoorva Ankit, 16 Nov)
//   2. the signed copy is always read as a PDF, so Download keeps saying "Download PDF"
//      ("signed copy is a pdf", Apoorva Ankit, 16 Nov)
//   4. the proof-of-signing file (the certificate) stays off this card, on the Repository record
//      ("repository record", Apoorva Ankit, 16 Nov) — already true: the certificate is Download
//      certificate on the document's ⋯ menu (envelopeCard.ts docSigningMenu), untouched here.
//
// LB-862's filing question (q.legal-document-how-the-signed-card-finds-its-filing-state) was
// answered for the Repository: "should open that in repository" (Apoorva Ankit, on LB-862). So
// the card asks Legal Repository | Filing (data/repositoryFiling.ts) with the envelope's DocuSign id
// (`useSignedFiling`) and, by what it answers for this document (`signedCardState`), shows:
//   filed      the design's words: "Signed and filed", who signed through what and when, that the
//              final copy is in the Repository filed under the request's counterparty, and the facts
//              Filed in, File and Envelope; Open in Repository and Download PDF;
//   filing     the app's working card with the design's four filing steps, never blank;
//   not filed  everyone signed, the signed copy is safe on the request, the reason, and Download
//              signed PDF. The design's Try again is not built: the Repository has no call that
//              files a signed copy again (a PM question, left open on LB-862);
//   no filing, a refusal (not legal: the Repository is legal's) or a failed read: the plain card
//              — who signed and when, and Download PDF — with no Repository on it.
import { useNavigate } from 'react-router-dom'
import type { LegalEnvelope } from '@/data/intakeRecords'
import { repositoryDocumentPath, type RepositoryRead } from '@/data/repository'
import { filingReason, filingStepAt, useSignedFiling, type FilingAnswer } from '@/data/repositoryFiling'
import { WorkingCard } from '@/clavia/shared/WorkingCard'

const SEAL_D = 'M12 2.8l2.1 1.5 2.6-.1.8 2.5 2.1 1.5-.8 2.5.8 2.5-2.1 1.5-.8 2.5-2.6-.1L12 21.2l-2.1-1.5-2.6.1-.8-2.5-2.1-1.5.8-2.5-.8-2.5 2.1-1.5.8-2.5 2.6.1z M8.6 12.2l2.3 2.2 4.6-4.8'
const TICK_D = 'M3 7.4l2.4 2.3L11 4.3'
const WARN_D = 'M12 4.2l8.4 14.6H3.6z M12 10v3.8 M12 16.4h.01'

const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })

/** The service a signed card names, from the envelope's provider; the design's own three names. */
export const signingServiceName = (provider?: string): string =>
  provider === 'docusign' ? 'DocuSign' : provider === 'clavia' ? 'Clavia e-sign' : provider === 'adobe' ? 'Adobe Acrobat Sign' : 'the signing service'

/** When everyone signed: the envelope's own `ended`, or, with no envelope read yet, the latest signer's `at`. */
const signedAt = (e: LegalEnvelope | undefined): number | undefined => e?.ended ?? ((e?.signers ?? []).reduce((max, s) => Math.max(max, s.at ?? 0), 0) || undefined)

/** "Signed by everyone through DocuSign on 15 Nov." — who, through what, when; the filed card
 *  adds where the final copy now lives. */
export function signedSentence(e: LegalEnvelope | undefined): string {
  const service = signingServiceName(e?.provider)
  const at = signedAt(e)
  return at ? `Signed by everyone through ${service} on ${DAY.format(new Date(at))}.` : `Signed by everyone through ${service}.`
}

/**
 * The filed card's sentence, in the design's words: "… The final copy is in the Repository, filed
 * under Northwind Ltd." The counterparty is the request's own (`counterparty_info.name`); with
 * none, the sentence ends at "in the Repository."
 */
export function filedSentence(e: LegalEnvelope | undefined, counterparty?: string | null): string {
  const cp = counterparty?.trim()
  return `${signedSentence(e)} The final copy is in the Repository${cp ? `, filed under ${cp}` : ''}.`
}

/**
 * The working card's steps while the signed copy is filed, the design's four
 * (SignedDocumentState.html, Filing); the server's own step codes stand under them by
 * `filingStepAt` (data/repositoryFiling.ts).
 */
export function filingSteps(signatures: number, request?: string): { label: string; meta?: string }[] {
  return [
    { label: 'Received the signed copy', meta: signatures > 0 ? `${signatures} signature${signatures === 1 ? '' : 's'}` : undefined },
    { label: 'Checking every signature' },
    { label: 'Filing it in the Repository' },
    { label: `Linking it to ${request?.trim() || 'the request'}` },
  ]
}

/** What the signed card shows, from the Repository's filing answer for this one document. */
export type SignedCardState =
  | { k: 'plain' }
  | { k: 'filed'; repositoryDocumentId: string; documentName: string }
  | { k: 'filing'; at: number }
  | { k: 'not-filed'; reason: string }

const PLAIN = { k: 'plain' } as const satisfies SignedCardState

/**
 * The card's state for `documentId`: its own filing among the envelope's (an envelope can carry
 * several documents), read as filed / filing / not filed. No answer yet, a refusal (`forbidden`:
 * not legal), a failed read, no filing for this document, or one filed with no record to open:
 * the plain card, which never claims where the copy is.
 */
export function signedCardState(read: Pick<RepositoryRead<FilingAnswer>, 'data' | 'forbidden' | 'error'> | undefined, documentId: string): SignedCardState {
  if (!read || read.forbidden || read.error || !read.data) return PLAIN
  const f = read.data.filings.find((x) => x.requestDocumentId === documentId)
  if (!f) return PLAIN
  if (f.state === 'added') return f.repositoryDocumentId ? { k: 'filed', repositoryDocumentId: f.repositoryDocumentId, documentName: f.documentName } : PLAIN
  if (f.state === 'in-process') return { k: 'filing', at: filingStepAt(f.step) }
  // not-added and gone alike: the gone state's own words and a Try again are PM questions on LB-862,
  // so it keeps the not-filed card's words for now
  return { k: 'not-filed', reason: filingReason(f) }
}

const Seal = ({ bad }: { bad?: boolean }) => (
  <span className={bad ? 'rqp-signed-seal is-bad' : 'rqp-signed-seal'} aria-hidden="true">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={bad ? WARN_D : SEAL_D} />
    </svg>
  </span>
)

export default function SignedDocumentCard({
  envelope,
  state = PLAIN,
  counterparty,
  onDownload,
  onOpenRepository,
  downloadBusy,
}: {
  /** the document's envelope (envelopeForDoc), for who signed it, when and through what */
  envelope: LegalEnvelope | undefined
  /** the request's counterparty, the filed card's "filed under"; left out when unknown */
  counterparty?: string | null
  /** filed or not filed, from `signedCardState`; plain when not given (filing is `SignedDocumentPanel`'s working card) */
  state?: Exclude<SignedCardState, { k: 'filing' }>
  /** Download PDF (q.legal-document-where-the-certificate-sits-on-the-signed-card answered: certificate stays off the card) */
  onDownload: () => void
  /** Open in Repository, on the filed card alone */
  onOpenRepository?: (repositoryDocumentId: string) => void
  downloadBusy?: boolean
}) {
  // not filed: the design's own words, then the reason and Download signed PDF (no Try again, see the top).
  // The live region is the head (title and sentence) alone, so a reader is told the state, not the buttons
  if (state.k === 'not-filed') {
    return (
      <div className="rqp-signed-card">
        <div className="rqp-signed-head" role="status">
          <Seal bad />
          <p className="rqp-signed-title">Signed, not filed yet</p>
          <p className="rqp-signed-line">Everyone has signed and the signed copy is safe on this request. It couldn’t be filed in the Repository.</p>
        </div>
        <p className="rqp-signed-note">{/[.!?]$/.test(state.reason) ? state.reason : `${state.reason}.`}</p>
        <div className="rqp-signed-actions">
          <button type="button" className="pb-btn" disabled={downloadBusy} onClick={onDownload}>
            Download signed PDF
          </button>
        </div>
      </div>
    )
  }
  const filed = state.k === 'filed' ? state : null
  const signers = (envelope?.signers ?? []).filter((s) => s.state === 'signed')
  const dsId = envelope?.docusign?.envelopeId
  return (
    <div className="rqp-signed-card">
      <div className="rqp-signed-head" role="status">
        <Seal />
        {filed && <p className="rqp-signed-title">Signed and filed</p>}
        <p className="rqp-signed-line">{filed ? filedSentence(envelope, counterparty) : signedSentence(envelope)}</p>
      </div>
      {signers.length > 0 && (
        <ul className="rqp-signed-signers">
          {signers.map((s, i) => (
            <li key={i}>
              <span className="rqp-signed-who">{s.who || 'Not named'}</span>
              <span className="rqp-signed-at">
                <svg viewBox="0 0 14 14" width="11" height="11" aria-hidden="true">
                  <path d={TICK_D} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {s.at ? DAY.format(new Date(s.at)) : 'Signed'}
              </span>
            </li>
          ))}
        </ul>
      )}
      {/* the design's facts: where it is filed, the file, and the envelope it came from, for anyone who
          needs to trace it. The filing answer names no folder and no page count, so Filed in is the
          Repository alone and File is its name alone */}
      {filed && (
        <dl className="rqp-signed-facts">
          <dt>Filed in</dt>
          <dd>Repository</dd>
          {filed.documentName && (
            <>
              <dt>File</dt>
              <dd>{filed.documentName}</dd>
            </>
          )}
          {dsId && (
            <>
              <dt>Envelope</dt>
              <dd>
                <code>{dsId}</code>
              </dd>
            </>
          )}
        </dl>
      )}
      <div className="rqp-signed-actions">
        {filed && onOpenRepository && (
          <button type="button" className="pb-btn pb-btn--primary" onClick={() => onOpenRepository(filed.repositoryDocumentId)}>
            Open in Repository
          </button>
        )}
        <button type="button" className="pb-btn" disabled={downloadBusy} onClick={onDownload}>
          Download PDF
        </button>
      </div>
    </div>
  )
}

/**
 * The signed card in the document panel, with where its copy is filed: legal asks the Repository
 * by the envelope's DocuSign id (`useSignedFiling`, read again every few seconds while it is
 * filed); anyone else asks nothing and sees the plain card, as the Repository is legal's own
 * (the /repository route is legal only). While it is filed, the app's working card with the
 * Repository's own check steps stands in its place.
 */
export function SignedDocumentPanel({
  documentId,
  title,
  envelope,
  legal,
  counterparty,
  request,
  onDownload,
  downloadBusy,
}: {
  documentId: string
  /** the document's name on screen, for the working card's title */
  title: string
  envelope: LegalEnvelope | undefined
  legal: boolean
  /** the request's counterparty, for the filed card's "filed under" */
  counterparty?: string | null
  /** the request's number (RQ-1644), for the working card's "Linking it to …" */
  request?: string
  onDownload: () => void
  downloadBusy?: boolean
}) {
  const navigate = useNavigate()
  const dsId = legal ? envelope?.docusign?.envelopeId?.trim() || undefined : undefined
  const read = useSignedFiling(dsId, documentId)
  const state = signedCardState(dsId ? read : undefined, documentId)
  if (state.k === 'filing') {
    return (
      <div className="rqart-wc">
        <WorkingCard
          title={`Filing the signed ${title}`}
          sub={`From ${signingServiceName(envelope?.provider)}${dsId ? ` · envelope ${dsId.slice(0, 9)}` : ''}`}
          steps={filingSteps((envelope?.signers ?? []).filter((s) => s.state === 'signed').length, request)}
          at={state.at}
        />
      </div>
    )
  }
  return (
    <SignedDocumentCard
      envelope={envelope}
      state={state}
      counterparty={counterparty}
      onDownload={onDownload}
      onOpenRepository={(id) => navigate(repositoryDocumentPath(id))}
      downloadBusy={downloadBusy}
    />
  )
}

/** The line over a draft of a signed document, in the design's words (Viewing a draft). */
export const signedDraftLine = (n: number, filed: boolean) =>
  `This is draft v${n}, not the signed version.${filed ? ' The signed copy is in the Repository.' : ''}`

/**
 * The words of the line over a draft under a signed document
 * (legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one). The design's
 * second sentence, that the signed copy is in the Repository, only once the Repository says it is
 * filed: legal asks it as the signed card does (the same query, so it is asked once); anyone else
 * gets the first sentence alone.
 */
export function SignedDraftLine({ n, documentId, envelope, legal }: { n: number; documentId: string; envelope: LegalEnvelope | undefined; legal: boolean }) {
  const dsId = legal ? envelope?.docusign?.envelopeId?.trim() || undefined : undefined
  const read = useSignedFiling(dsId, documentId)
  return <span>{signedDraftLine(n, signedCardState(dsId ? read : undefined, documentId).k === 'filed')}</span>
}
