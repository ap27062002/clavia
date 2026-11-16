// A request's own document, in the canvas beside a chat (LB-512,
// legal-document.propose-edits-by-chat). Clavia's propose_edit writes its change into the
// document's live doc as tracked changes; this panel is the request page's document pane for that
// document: the same editor (LiveDocEditor, with Show changes, Accept and Reject), and the same
// toolbar actions (Download, Email with Outlook, Open in Word) under the same who-may gates, from
// the same code (requestDocuments.ts). Open RQ-… goes to the request with this document on show.
// It also opens for a document or comparison Clavia adds to the request from a chat (LB-513).
//
// It shows the newest version only: that is the one Clavia proposes into and the one edited in
// place. Comments, the version list and the document menu stay on the request page.
//
// VIEW ONLY FOR NOW (request 2026-11-11, q.legal-document-view-only-chat-panel): with the
// DOCUMENT_EDITING switch off (./documentEditing, the default) the panel shows the newest version's
// Word file, drawn by docx-preview (VersionDocxView), and the editor above is not drawn. The editor
// code is kept: turning the switch on brings today's editing back unchanged.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, CONTRACT_D, EXPAND_D, Ic } from '@/clavia/artifact/components/icons'
import { isComparisonDoc, isRedlineVersion } from '@/clavia/intake/CompareDialog'
import { envelopeForDoc } from '@/clavia/intake/envelopeCard'
import EmailWithOutlook from '@/clavia/intake/EmailWithOutlook'
// the editor loads only with DOCUMENT_EDITING on (./editorParts)
import { LiveDocEditor, preloadEditorParts } from '@/clavia/intake/editorParts'
import VersionDocxView from '@/clavia/intake/VersionDocxView'
import { DOCUMENT_EDITING } from '@/clavia/intake/documentEditing'
import { makesOwnDocOnOpen } from '@/clavia/intake/documentPane'
import { NO_WORD_FOR_REDLINE, pdfComparison, readDocuments, shortTitle, showsSignedCard, SIGNED_NO_WORD, useDocumentFiles, wordLabel, wordOffForSigned, type LiveVersion } from '@/clavia/intake/requestDocuments'
import { versionLocked } from '@/clavia/intake/versionDoc'
import { needsOwnDoc, ownDocLine, useVersionDocs } from '@/clavia/intake/ownVersionDoc'
import EmptyState from '@/clavia/shared/EmptyState'
import { Tip } from '@/clavia/shared/Tip'
import { useEmailOutlookButton } from '@/clavia/intake/useEmailOutlookButton'
import word from '@/clavia/icons/brand/word.svg'
import outlook from '@/clavia/icons/brand/outlook.svg'
import {
  ENTITY,
  canEmail,
  editBlockedBy,
  failureMessage,
  isLegalUser,
  useDocumentVersions,
  useEmailCreate,
  useRefresh,
  useRequest,
  useRequestDocuments,
  useSignedInUser,
} from '@/data'
import { requestDocumentHref } from '@/data/proposeEdit'

const DOWN_D = '<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M5 19.5h14"/>'

export default function RequestDocumentArtifact({ documentId, requestNumber }: { documentId: string; requestNumber: string }) {
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded } = useArtifactStore.getState()
  const navigate = useNavigate()
  const signedIn = useSignedInUser()
  const legal = isLegalUser(signedIn.roleIds)
  const refresh = useRefresh()
  const { data: found, loading, error } = useRequest(requestNumber)
  const r = found?.[0]
  const { data: docRows, loading: docsLoading, error: docsError } = useRequestDocuments(r?.id)
  const { data: versionRows } = useDocumentVersions(docRows)
  const docs = useMemo(() => readDocuments(docRows ?? [], versionRows ?? []), [docRows, versionRows])
  const doc = docs.find((d) => d.id === documentId) ?? null
  const at = doc ? doc.versions.length - 1 : -1
  const ver: LiveVersion | null = doc && at >= 0 ? (doc.versions[at] as LiveVersion) : null
  // PM ruling 2: a version with no doc of its own is made one before its first edit (./ownVersionDoc)
  const versionDocs = useVersionDocs()
  const { download, openWord, busy } = useDocumentFiles(versionDocs.ensure, requestNumber)
  const { emailCreate } = useEmailCreate()
  const [emailing, setEmailing] = useState(false)
  // without an Outlook connection of the person's own, a click offers Connect in a snackbar
  // (legal-email.create.r.off-without-an-own-outlook-connection); read only for those who may email
  const openEmailing = useCallback(() => setEmailing(true), [])
  const emailButton = useEmailOutlookButton(!!r && canEmail(signedIn, r.assignee_user_id), openEmailing)
  // opened for a proposal, so its changes are what the panel shows first (Accept and Reject)
  const [changes, setChanges] = useState(true)
  const [saveLine, setSaveLine] = useState('')
  const [unreadable, setUnreadable] = useState(false)
  // the editor, fetched as the panel opens when DOCUMENT_EDITING is on (./editorParts)
  useEffect(() => {
    void preloadEditorParts()
  }, [])

  const cpName = r?.counterparty_info?.name ?? null
  const title = doc ? shortTitle(doc, cpName) : 'Document'
  // the newest version, and its own doc (LB-561: each version has its own; made here when it has none, PM ruling 2)
  const verDoc = doc && ver ? versionDocs.docOf(doc, at) : undefined
  // only the version sent for signature is locked (PM ruling 5)
  const verLocked = doc && ver ? versionLocked(doc, at) : false
  const ownDocState = doc && ver ? versionDocs.stateOf(doc, at) : undefined
  // not while the panel is view only (DOCUMENT_EDITING off): opening it makes nothing
  const makeOwnDoc = makesOwnDocOnOpen(!!doc && !!ver && !pdfComparison(ver) && needsOwnDoc(doc, at, { legal, state: ownDocState }))
  useEffect(() => {
    if (makeOwnDoc && doc) void versionDocs.ensure(doc, at).catch(() => undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [makeOwnDoc, doc?.id, at])
  const ownLine = legal && !verDoc && !verLocked ? ownDocLine(ownDocState ?? (makeOwnDoc ? { making: true } : undefined), `v${at + 1}`) : null
  const editWhy = doc && ver ? (ownLine ?? editBlockedBy({ legal, artifactId: verDoc, locked: verLocked })) : null
  const typesHere = DOCUMENT_EDITING && !!verDoc && !!ver && editWhy === null
  // not typed into here (outside legal, or locked): the live doc read only, its tracked changes on
  // show, as the request page shows it outside legal (LB-76 step 1)
  const readsLive = DOCUMENT_EDITING && !typesHere && !signedIn.loading && !!doc && !!verDoc && !!ver && !isComparisonDoc(doc) && !isRedlineVersion(ver) && !unreadable
  const docxUrl = ver?.url && /\.docx$/i.test(ver.file ?? '') && !ver.redline?.length ? ver.url : undefined
  const goToRequest = () => navigate(requestDocumentHref(requestNumber, documentId))

  const body = (() => {
    if (error || docsError) {
      return <EmptyState size="box" tone="error" title="This document could not be loaded" line={failureMessage(error ?? docsError, 'Try again in a moment.')} />
    }
    if (loading || docsLoading || (r && !docRows) || signedIn.loading) return <div className="pbv-gone">Opening…</div>
    // q.legal-document-chat-edits-panel-document-gone: built as the recommended option
    if (!r || !doc || !ver) {
      return (
        <EmptyState
          size="box"
          icon="search"
          title="This document is no longer on the request"
          line={r ? `It was removed from ${r.request_key}.` : `There is no request numbered “${requestNumber}”.`}
          actions={r ? [{ label: `Open ${r.request_key}`, onClick: goToRequest, primary: true }] : undefined}
        />
      )
    }
    // the editor is hidden (DOCUMENT_EDITING off): the newest version's Word file, view only
    if (!DOCUMENT_EDITING) {
      return (
        <VersionDocxView
          key={`${doc.id}:${doc.versions.length}`}
          doc={doc}
          ver={ver}
          latest
          label={`v${at + 1}`}
          userId={signedIn.userId}
          // read again after Clavia's next proposal or Word's sync: the newest words are looked at again
          again={docRows}
          title={title}
          // the signed card alone (LB-862): who signed it, Download PDF, and for legal where it is filed
          envelope={envelopeForDoc(r?.envelopes, doc.id)}
          onDownload={() => download(doc, ver)}
          downloadBusy={busy}
          legal={legal}
          counterparty={cpName}
          request={r?.request_key}
          fallback={
            // no Word file to draw (a version with no .docx and no live doc): the request page shows
            // its stored text, so the panel says so and goes there
            <EmptyState size="box" title="This document is shown on the request page" actions={[{ label: `Open ${r.request_key}`, onClick: goToRequest, primary: true }]} />
          }
        />
      )
    }
    if (typesHere && verDoc) {
      return (
        <LiveDocEditor
          key={`${doc.id}:${doc.versions.length}:${verDoc}`}
          artifactId={verDoc}
          documentId={doc.id}
          // the save is recorded on this version; on one whose approval waits, the server marks this
          // person so the request page asks to restart it at their next open (LB-561)
          version={ver.position ?? at + 1}
          docxUrl={docxUrl}
          onActivity={() => refresh(ENTITY.legalActivity)}
          onSaveLine={setSaveLine}
          userId={signedIn.userId}
          userName={signedIn.name}
          canResolve={legal}
          showChanges={changes}
          onShowChanges={setChanges}
        />
      )
    }
    if (readsLive && verDoc) {
      return (
        <LiveDocEditor
          key={`ro:${doc.id}:${doc.versions.length}:${verDoc}`}
          readOnly
          artifactId={verDoc}
          documentId={doc.id}
          docxUrl={docxUrl}
          userId={signedIn.userId}
          showChanges={changes}
          onShowChanges={setChanges}
          onUnavailable={() => setUnreadable(true)}
        />
      )
    }
    // a document this panel cannot draw (a comparison, no live doc, a live doc that cannot be
    // read): the request page draws every kind, so it says why and goes there
    return (
      <EmptyState
        size="box"
        title={editWhy ?? 'This document is shown on the request page'}
        actions={[
          { label: `Open ${r.request_key}`, onClick: goToRequest, primary: true },
          // its own doc could not be made: ask again (PM ruling 2)
          ...(ownDocState && 'error' in ownDocState ? [{ label: 'Try again', onClick: () => versionDocs.retry(doc, at) }] : []),
        ]}
      />
    )
  })()

  return (
    <div className="deck-view" data-kind="request-document" data-banner="false">
      <header className="deck-top">
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">{title}</span>
            {ver && <span className="deck-title-sub">{`${requestNumber} · v${at + 1}`}</span>}
          </div>
        </div>
        <div className="deck-top-actions rqp-bar-r">
          {typesHere && saveLine && (
            <span className="rqp-save-line" aria-live="polite">
              {saveLine}
            </span>
          )}
          {doc && ver && (
            <>
              {/* the newest version is the one on show here: a signed one is its PDF (LB-862) */}
              <Tip label={showsSignedCard(doc, true) ? 'Download signed PDF' : 'Download'}>
                <button
                  className="rqp-tool rqp-tool--icon"
                  type="button"
                  aria-label={showsSignedCard(doc, true) ? 'Download signed PDF' : 'Download'}
                  disabled={busy}
                  onClick={() => download(doc, ver)}
                >
                  <Ic d={DOWN_D} />
                </button>
              </Tip>
              {/* the request's assignee or a legal admin only (legal-email.create.r.who-may) */}
              {r && canEmail(signedIn, r.assignee_user_id) && (
                <Tip label={emailButton.tip}>
                  <button className="rqp-tool rqp-tool--icon" type="button" aria-label="Email with Outlook" disabled={emailButton.disabled} onClick={emailButton.onClick}>
                    <img src={outlook} alt="" />
                  </button>
                </Tip>
              )}
              {/* legal only (legal-document.open-in-editor.r.who-may) */}
              {legal && (
                <Tip label={wordOffForSigned(doc) ? SIGNED_NO_WORD : pdfComparison(ver) ? NO_WORD_FOR_REDLINE : wordLabel(doc, ver)}>
                  <button
                    className="rqp-tool rqp-tool--word"
                    type="button"
                    aria-label={wordOffForSigned(doc) ? 'Open in Word' : wordLabel(doc, ver)}
                    disabled={busy || pdfComparison(ver) || wordOffForSigned(doc)}
                    onClick={() => openWord(doc, ver)}
                  >
                    <img src={word} alt="" />
                    <span className="rqp-tool-t">{wordOffForSigned(doc) ? 'Open in Word' : wordLabel(doc, ver)}</span>
                  </button>
                </Tip>
              )}
            </>
          )}
          <Tip label={`Open ${requestNumber}`}>
            <Link className="rqp-tool" to={requestDocumentHref(requestNumber, documentId)}>
              {`Open ${requestNumber}`}
            </Link>
          </Tip>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={() => setExpanded(!expanded)}>
            <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
          </button>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={close}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="rqp-right lb-rqdoc">
        <div className="rqp-docbody">
          <div className={DOCUMENT_EDITING ? 'rqp-scroll' : 'rqp-scroll is-frame'}>
            {DOCUMENT_EDITING && editWhy && (typesHere || readsLive) && (
              <div className="rqp-live-bar is-ro" role="note">
                <span>{editWhy}</span>
              </div>
            )}
            {body}
          </div>
        </div>
      </div>
      {emailing && doc && r && (
        <EmailWithOutlook
          requestKey={requestNumber}
          docs={docs}
          docId={doc.id}
          at={at}
          create={(m) => emailCreate({ requestId: r.id, documentId: doc.id, ...m })}
          onDone={(say) => {
            toast.success(say)
            refresh(ENTITY.legalActivity)
          }}
          onClose={() => setEmailing(false)}
        />
      )}
    </div>
  )
}
