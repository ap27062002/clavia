// The Ask Clavia tab of a request document's side pane (LB-553): the Word pane's Ask screen, the
// same copilot on the same agent (clavia_agent), on the request's live document. The agent reads it
// and proposes edits through the document tools this tab hands the copilot (documentHost/web
// askTools, LB-554); it never changes the document itself (legal-document.ask-in-pane.r.is-the-agent).
// The legal side only: the page passes it in only for them (r.who-may-ask).

import { Suspense, useEffect, useMemo, type RefObject } from 'react'
import { lazyWithReload } from '@/lib/lazyWithReload'

import { DocumentHostProvider } from '@/documentHost/context'
import { startClientTools } from '@/documentHost/web/clientTools'
import { markClause } from '@/documentHost/web/mark'
import { askDocAccess, useWebHost } from '@/documentHost/web/webHost'
import { useDocApi, useSignedInUser } from '@/data'
import { editBlockedBy } from '@/data/liveDoc'

import type { IntakeDocument } from '@/clavia/data/intake'
import type { AskPlace } from '@/ask/AskScreen'

import '@/word/word.css'

import requestDocPrompt from './requestDocPrompt.txt?raw'

// lazy: the copilot brings the platform's block runtime (see App.tsx)
const AskScreen = lazyWithReload(() => import('@/ask/AskScreen'))

const today = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`
}

/** The context a new chat on this document starts with: the web's prompt, naming the document. */
export function requestDocContext(doc: { id: string; title: string; requestKey: string; version: number }): string {
  return requestDocPrompt
    .replace('{{request}}', doc.requestKey)
    .replace('{{title}}', doc.title.replace(/"/g, "'"))
    .replace('{{documentId}}', doc.id)
    .replace('{{version}}', String(doc.version))
    .replace('{{today}}', today())
}

/**
 * Where this document's chats live: one tag per document, so the history drawer lists only this
 * document's, and the app's History (which reads its own tags only) lists none of them
 * (legal-document.ask-in-pane.r.where-the-chat-is-kept).
 */
export function askPlaceFor(doc: { id: string; title: string; requestKey: string; version: number }): AskPlace {
  return {
    chatSource: `request-doc:${doc.id}`,
    chatIdKey: `request-doc-chat:${doc.id}`,
    context: () => requestDocContext(doc),
  }
}

export default function DocAsk({
  doc,
  request,
  pageRef,
  latest = true,
}: {
  doc: IntakeDocument
  request: { id: string; request_key?: string }
  pageRef: RefObject<HTMLElement | null>
  /** the version on show is the document's newest: only then can the pane write (LB-542 0B) */
  latest?: boolean
}) {
  const me = useSignedInUser()
  const { callDoc } = useDocApi()
  const newest = doc.versions[doc.versions.length - 1]
  const version = newest?.n ?? doc.versions.length
  const requestKey = request.request_key || request.id
  const webDoc = useMemo(
    () => ({ id: doc.id, title: doc.title, requestId: requestKey, requestRowId: request.id, version, artifactId: doc.artifactId }),
    [doc.id, doc.title, requestKey, request.id, version, doc.artifactId],
  )
  const host = useWebHost(webDoc, {
    me: { userId: me.userId, name: me.name },
    page: () => pageRef.current,
    // the page's own reason the document cannot take an edit: an older version on show (LB-542 0B),
      // out for signature or signed, or added before editing (legal-document.apply-suggestion)
      locked: editBlockedBy({ legal: true, latest, artifactId: doc.artifactId, locked: doc.locked }),
    marker: () => ({ markClause: (ids, text) => (pageRef.current ? markClause(pageRef.current, ids, text) : false) }),
  })
  // the document tools, for this tab's copilot only, while the tab is open
  useEffect(() => {
    const access = askDocAccess(callDoc, webDoc, () => pageRef.current)
    const stop = startClientTools(access)
    return () => {
      stop()
      access.stop()
    }
  }, [callDoc, webDoc, pageRef])
  const place = useMemo(() => askPlaceFor({ id: doc.id, title: doc.title, requestKey, version }), [doc.id, doc.title, requestKey, version])
  return (
    <DocumentHostProvider host={host}>
      <Suspense fallback={<p className="rqp-cp-none">Opening Ask Clavia…</p>}>
        {/* the Word pane's Ask look (word.css, scoped to .word-pane), embedded in the page */}
        <div className="rqp-cp-ask word-pane word-pane--embedded relative flex h-full min-h-0 flex-col">
          <AskScreen place={place} />
        </div>
      </Suspense>
    </DocumentHostProvider>
  )
}
