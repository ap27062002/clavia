// The Playbook tab of a request document's side pane (LB-551): the Word add-in's Playbook review,
// the same screen, run on the request's live document through the web document host
// (documentHost/web). Its states and behaviour are the Word add-in's, with no change
// (legal-document.run-playbook.r.same-as-word); the legal side only (the page passes it in only
// for them, legal-document.run-playbook.r.the-tab-for-non-legal).

import { Suspense, useState, type RefObject } from 'react'
import { lazyWithReload } from '@/lib/lazyWithReload'

import { DocumentHostProvider } from '@/documentHost/context'
import { markClause } from '@/documentHost/web/mark'
import { useWebHost } from '@/documentHost/web/webHost'
import { useSignedInUser } from '@/data'
import { editBlockedBy } from '@/data/liveDoc'
import { ReviewSheetContainer } from '@/review/sheetContainer'

import type { IntakeDocument } from '@/clavia/data/intake'

// lazy: the review screen and its engine load when the tab is first opened
const PlaybookReviewScreen = lazyWithReload(() => import('@/review/PlaybookReviewScreen'))

export default function DocPlaybook({
  doc,
  request,
  pageRef,
  latest = true,
}: {
  doc: IntakeDocument
  request: { id: string; request_key?: string }
  /** the page's editor root, where a clause is marked when its row is opened */
  pageRef: RefObject<HTMLElement | null>
  /** the version on show is the document's newest: only then can the pane write (LB-542 0B) */
  latest?: boolean
}) {
  const me = useSignedInUser()
  // the pane's own box: the review's sheets open inside it, not across the whole page (LB-541)
  const [sheets, setSheets] = useState<HTMLDivElement | null>(null)
  const newest = doc.versions[doc.versions.length - 1]
  const host = useWebHost(
    {
      id: doc.id,
      title: doc.title,
      requestId: request.request_key || request.id,
      requestRowId: request.id,
      // the live document is always the newest version: that is what a run reads and an apply writes
      version: newest?.n ?? doc.versions.length,
      artifactId: doc.artifactId,
    },
    {
      me: { userId: me.userId, name: me.name },
      page: () => pageRef.current,
      // out for signature or signed: Apply is off with the page's own reason
      // (legal-document.apply-suggestion.r.a-read-only-document-is-refused)
      // the page's own reason the document cannot take an edit: an older version on show (LB-542 0B),
      // out for signature or signed, or added before editing (legal-document.apply-suggestion)
      locked: editBlockedBy({ legal: true, latest, artifactId: doc.artifactId, locked: doc.locked }),
      marker: () => ({ markClause: (ids, text) => (pageRef.current ? markClause(pageRef.current, ids, text) : false) }),
    },
  )
  return (
    <DocumentHostProvider host={host}>
      <ReviewSheetContainer.Provider value={sheets}>
        <div className="rqp-cp-sheets" ref={setSheets}>
          <Suspense fallback={<p className="rqp-cp-none">Opening the playbook review…</p>}>
            {/* one review per document, kept while the page is open and not after a reload */}
            <PlaybookReviewScreen sessionKey={`request-doc:${doc.id}`} />
          </Suspense>
        </div>
      </ReviewSheetContainer.Provider>
    </DocumentHostProvider>
  )
}
