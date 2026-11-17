// A version of a request's document, VIEW ONLY: the Word file `docxChoice` picks, drawn as Word
// draws it (DocxView). Shared by the request page's document pane and the request-document panel
// beside a chat (LB-512), so both show the same file. When the live doc moves past the file on
// show, the Word file with the latest words is made and swapped in on its own (LB-506): the file on
// show stays, under a quiet Updating line, until the new one is drawn, so the pane never goes blank.
// A failed make keeps the file on show and says why, with Try again. When the file cannot be
// fetched or drawn, the viewer says why and `fallback` (the version's words) shows under it (LB-580).
// While a Word file is on its way (its revision read, or one being made because the version has none
// of its own), the pane waits on "Opening the document…" rather than showing the plain words first
// and the styled page seconds later; past WORD_WAIT_MS the words show meanwhile, under a line.
//
// The version on show is never drawn as Word when it is the signed copy: signing comes back as a
// PDF, which broke the previewer (f.2026-11-15-the-panel-breaks-on-a-signed-pdf). That version
// shows SignedDocumentCard instead (legal-document.r.a-signed-document-shows-a-card-not-a-preview,
// LB-862), checked after every hook below so they stay in the same order when a document moves
// to signed without this view remounting (its key names the version, not the signing state).
import { useEffect, useState, type ReactNode } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LegalEnvelope } from '@/data/intakeRecords'
import { SignedDocumentPanel } from '@/clavia/intake/SignedDocumentCard'
import { downloadName, showsSignedCard, type LiveVersion } from '@/clavia/intake/requestDocuments'
import { docxChoice, forgetMade, liveDocOf, paneBody, slowAfter, UPDATING_LINE, useVersionDocx, WHILE_MADE_LINE, wordsWhileMade, type DocxChoice } from '@/clavia/intake/versionDocx'
import { versionInWord } from '@/clavia/intake/wordSessions'
import { DocxView, isDocxFailure, type DocxViewState } from '@/clavia/shared/docxView/DocxView'

export default function VersionDocxView({
  doc,
  ver,
  latest,
  label,
  userId,
  withEdits = false,
  again,
  title,
  fallback,
  onState,
  choice: picked,
  envelope,
  legal = false,
  counterparty,
  request,
  onDownload,
  downloadBusy,
}: {
  /** the file the page already picked for this version (`viewPane`), so it is not picked twice */
  choice?: DocxChoice
  doc: IntakeDocument
  ver: LiveVersion
  latest: boolean
  /** how the page names the version: "v3" */
  label: string
  /** the signed-in person: a made file carries only the threads they may read, so it is kept per person */
  userId: string | undefined
  withEdits?: boolean
  /** changes when the documents are read again, so the newest version is looked at again */
  again?: unknown
  title?: string
  /** what is shown when the version has no Word file, none made yet, or the file cannot be drawn (its stored text, or why there is none) */
  fallback: ReactNode
  onState?: (state: DocxViewState['k']) => void
  /** the document's envelope (envelopeCard.ts envelopeForDoc), read for the signed card alone */
  envelope?: LegalEnvelope
  /** legal sees where the signed copy is filed, and Open in Repository; anyone else the plain card */
  legal?: boolean
  /** the request's counterparty and number, for the signed card's "filed under" and its filing steps */
  counterparty?: string | null
  request?: string
  /** Download PDF, on the signed card alone */
  onDownload?: () => void
  downloadBusy?: boolean
}) {
  const choice = picked ?? docxChoice({ doc, ver, latest, withEdits })
  const wordLive = versionInWord(doc.wordSessions ?? [], ver.n ?? ver.position ?? 1)
  const view = useVersionDocx(choice, { documentId: doc.id, artifactId: liveDocOf({ doc, ver, latest }), userId, label, again, wordLive })
  // the file whose drawing failed: its words show under the viewer's line (LB-580)
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  // the file last drawn: kept on screen while the next one loads out of sight, so a swap never blanks the pane
  const [drawn, setDrawn] = useState<string | null>(null)
  // a Word file being made has taken longer than WORD_WAIT_MS: the words show meanwhile, until the made file is drawn
  const [slow, setSlow] = useState(false)
  const waitingForMade = paneBody(view) === 'wait' && !view.checking
  useEffect(() => (waitingForMade ? slowAfter(() => setSlow(true)) : undefined), [waitingForMade])
  // only here, with DOCUMENT_EDITING off: with it on, RequestPage never mounts this view and the signed
  // version shows no card (not built, the book's LB-862 note on legal-document.r.a-signed-document-shows-a-card-not-a-preview)
  if (showsSignedCard(doc, latest)) {
    // the plain card's File fact: the name Download saves the signed copy under, always a PDF ("signed copy is a pdf")
    const fileName = downloadName(doc, doc.versions.length, { file: { mimeType: 'application/pdf' } })
    return <SignedDocumentPanel documentId={doc.id} title={title ?? 'document'} envelope={envelope} legal={legal} counterparty={counterparty} request={request} fileName={fileName} onDownload={onDownload ?? (() => undefined)} downloadBusy={downloadBusy} />
  }
  if (choice.k === 'none') return <>{fallback}</>
  const body = paneBody(view, slow)
  const words = wordsWhileMade({ body, slow, url: view.url, drawn })
  const updatingShown = view.updating && body === 'file' && !words
  const keep = drawn && view.url && drawn !== view.url ? drawn : null
  // the file on its way loads out of sight: beside the file on show, or under the words
  const outOfSight = (url: string) => url === view.url && (!!keep || words)
  const whileMade = (
    <>
      <div className="rqp-live-bar is-ro docx-view-behind" role="status">
        <span>{WHILE_MADE_LINE}</span>
      </div>
      {fallback}
    </>
  )
  return (
    <>
      {/* one live region, always there, so a reader is told each time the file is being updated */}
      {/* said over a file on show only: with none yet, the pane itself says it is opening */}
      <div className={updatingShown ? 'rqp-live-bar is-ro docx-view-behind' : 'docx-view-live-idle'} role="status" aria-live="polite">
        {/* LB-837: a comparison made from its doc says its own line, with no "latest edits" */}
        {view.updatingLine ? <span>{updatingShown ? view.updatingLine : ''}</span> : <span>{updatingShown ? UPDATING_LINE : ''}</span>}
      </div>
      {view.buildError ? (
        <div className="rqp-live-bar is-failed docx-view-behind" role="alert">
          <span>{view.buildError}</span>
          <button className="mx-link" type="button" disabled={view.building} onClick={view.build}>
            Try again
          </button>
        </div>
      ) : (
        view.behind && (
          <div className="rqp-live-bar is-ro docx-view-behind" role="note">
            <span>{view.behind.line}</span>
            <button className="mx-link" type="button" disabled={view.building} onClick={view.build}>
              {view.building ? 'Making the Word file…' : view.behind.action}
            </button>
          </div>
        )
      )}
      {body === 'file' && view.url ? (
        <>
          {(keep ? [keep, view.url] : [view.url]).map((url) => (
            // each file in its own slot, keyed by its address, so the swap keeps both views mounted; the
            // next one is drawn out of sight at the pane's own width, so it does not jump on the swap
            <div key={url} className={outOfSight(url) ? 'docx-view-slot is-next' : 'docx-view-slot'} aria-hidden={outOfSight(url) ? true : undefined}>
              <DocxView
                url={url}
                title={title}
                from={url === view.url ? view.from : 'file'}
                onState={(k) => {
                  if (url !== view.url) return
                  if (k === 'drawn') setDrawn(url)
                  else if (k !== 'loading') setDrawn(null)
                  // drawn and shown, or failed (its words show with the reason): the slow wait is over
                  if (k !== 'loading') setSlow(false)
                  // a made file kept from earlier that is gone: made again next time
                  if (isDocxFailure(k) && view.from === 'export') forgetMade(url)
                  setFailedUrl(isDocxFailure(k) ? url : null)
                  onState?.(k)
                }}
              />
            </div>
          ))}
          {words && whileMade}
          {failedUrl === view.url && fallback}
        </>
      ) : body === 'text' ? (
        // no Word file can be shown: the version's stored text, read only
        fallback
      ) : body === 'text-while-made' ? (
        // the Word file is slow to make: its words meanwhile, swapped for the file once it is drawn
        whileMade
      ) : (
        <div className="docx-view docx-view--note" data-state="loading" role="status" aria-busy>
          <p className="docx-preview-note">Opening the document…</p>
        </div>
      )}
    </>
  )
}
