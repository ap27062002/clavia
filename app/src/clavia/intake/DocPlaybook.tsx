// The Playbook tab of a request document's side pane (LB-551): the Word add-in's Playbook review,
// the same screen, run on the request's live document through the web document host
// (documentHost/web). Its states and behaviour are the Word add-in's, with no change
// (legal-document.run-playbook.r.same-as-word); the legal side only (the page passes it in only
// for them, legal-document.run-playbook.r.the-tab-for-non-legal).
//
// LB-561: it works on the version on show, through that version's own editable doc: Run and
// Re-run check it, Apply writes into it and Undo takes an apply out of the doc it went into
// (legal-document.run-playbook.r.switching-the-version-on-show). Each version keeps its last run
// while the page is open (./versionDoc `paneSessionKey`); the stored run stays one per reader,
// document and playbook, naming the version it read (7B, legal-document.run-playbook.r.where-a-run-is-kept).

import { Suspense, useState, type RefObject } from 'react'
import { lazyWithReload } from '@/lib/lazyWithReload'

import { DocumentHostProvider } from '@/documentHost/context'
import { markClause } from '@/documentHost/web/mark'
import { useWebHost } from '@/documentHost/web/webHost'
import { useSignedInUser } from '@/data'
import { writeLock } from '@/clavia/intake/documentEditing'
import { olderVersionPaneLine } from '@/clavia/intake/documentPane'
import { ReviewSheetContainer } from '@/review/sheetContainer'

import { paneSessionKey, paneVersion, paneWriteBlocked } from './versionDoc'

import type { IntakeDocument } from '@/clavia/data/intake'
import { RingNote } from '@/clavia/shared/Ring'

// lazy: the review screen and its engine load when the tab is first opened
const PlaybookReviewScreen = lazyWithReload(() => import('@/review/PlaybookReviewScreen'))

export default function DocPlaybook({
  doc,
  request,
  pageRef,
  at,
}: {
  doc: IntakeDocument
  request: { id: string; request_key?: string }
  /** the page's editor root, where a clause is marked when its row is opened */
  pageRef: RefObject<HTMLElement | null>
  /** where the version on show sits in `doc.versions`; the newest when left out */
  at?: number
}) {
  const me = useSignedInUser()
  // the pane's own box: the review's sheets open inside it, not across the whole page (LB-541)
  const [sheets, setSheets] = useState<HTMLDivElement | null>(null)
  const on = paneVersion(doc, at ?? doc.versions.length - 1)
  const host = useWebHost(
    {
      id: doc.id,
      title: doc.title,
      requestId: request.request_key || request.id,
      requestRowId: request.id,
      // the version on show and its own doc: what a run reads and names, and what an apply writes
      version: on.n,
      artifactId: on.artifactId,
    },
    {
      me: { userId: me.userId, name: me.name },
      page: () => pageRef.current,
      // the page's own reason the version on show cannot take an edit: one stored before every
      // version was editable, out for signature or signed (every version), or added before editing
      // (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show)
      // with DOCUMENT_EDITING off (view only) every version is locked: no Apply, Accept or Undo
      locked: writeLock(paneWriteBlocked(doc, on)),
      marker: () => ({ markClause: (ids, text) => (pageRef.current ? markClause(pageRef.current, ids, text) : false) }),
    },
  )
  const sessionKey = paneSessionKey(doc.id, on)
  // view only: an older version with no editable copy is not read here; the tab says where to go
  const olderLine = olderVersionPaneLine('playbook', { hasDoc: !!on.artifactId, newest: on.newest, newestLabel: `v${doc.versions.length}` })
  if (olderLine) return <p className="rqp-cp-none">{olderLine}</p>
  return (
    <DocumentHostProvider host={host}>
      <ReviewSheetContainer.Provider value={sheets}>
        <div className="rqp-cp-sheets" ref={setSheets}>
          <Suspense fallback={<RingNote label="Opening the playbook review…" />}>
            {/* one review per version on show, kept while the page is open and not after a reload;
                a run going finishes into the key it started under, whatever is on show by then */}
            <PlaybookReviewScreen key={sessionKey} sessionKey={sessionKey} />
          </Suspense>
        </div>
      </ReviewSheetContainer.Provider>
    </DocumentHostProvider>
  )
}
